"use client";

import { ContactShadows, RoundedBox } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useTheme } from "next-themes";
import { useEffect, useLayoutEffect, useMemo, useRef, useState, type RefObject } from "react";
import { MathUtils, PlaneGeometry, Vector3, type Camera, type Group, type PerspectiveCamera } from "three";
import { system } from "@/theme";
import { CONSOLE_SCREEN_ASPECT, CONSOLE_TURN_MS, CONSOLE_TURN_STEPS } from "./console.types";

/** Raw palette value from theme.ts (three.js needs a color, not a CSS variable). */
const token = (path: string) => String(system.token(`colors.schematic.${path}`));

/*
 * Model, in world units: a compact all-in-one CRT computer, 1 unit wide and
 * slightly taller than wide, built from primitives. The front face sits at
 * z = FRONT_Z; everything on it is measured from there.
 */
const BODY = { w: 1, h: 1.24, d: 0.6 };
const FRONT_Z = BODY.d / 2;
const SCREEN = { w: 0.88, h: 0.704, y: 0.19, bulge: 0.022 };
const SCREEN_Z = FRONT_Z + 0.018;
/** The HTML screen is a touch smaller than the glass, so a dark rim shows around it. */
const HTML_SCREEN = { w: 0.856, h: 0.856 / CONSOLE_SCREEN_ASPECT, z: SCREEN_Z + SCREEN.bulge };

const FOV = 28;
/** Below this canvas width (phones) the case faces forward and fills the width. */
const COMPACT_WIDTH = 520;
// Phones rest facing forward: a turned case would not fit the width symmetrically.
const REST_YAW = { wide: -0.34, compact: 0 };
const KICK_YAW = 0.2;

/** Fits the camera to the canvas and reports the HTML screen's on-screen pixel width. */
const useFraming = (onScreenWidth: (width: number) => void) => {
  const size = useThree((state) => state.size);
  const camera = useThree((state) => state.camera) as PerspectiveCamera;
  const invalidate = useThree((state) => state.invalidate);

  const framing = useMemo(() => {
    const aspect = size.width / Math.max(1, size.height);
    const tanHalf = Math.tan(MathUtils.degToRad(FOV / 2));
    const compact = size.width < COMPACT_WIDTH;
    // Whole case plus its shadow; phones face the visitor and fit by width.
    // Wide screens: the canvas overhangs the stage by 8% at the bottom (see the
    // CSS), so the fit height and target grow to keep the case where it was.
    const fitW = compact ? 1.06 : 1.24;
    const fitH = compact ? 1.32 : 1.46;
    const fit = Math.max(fitH / (2 * tanHalf), fitW / (2 * tanHalf * aspect));
    const targetY = compact ? -0.04 : -0.08;
    const screenDistance = fit - SCREEN_Z;
    const pxPerUnit = size.height / (2 * tanHalf * screenDistance);
    return {
      targetY,
      cameraZ: SCREEN_Z + screenDistance,
      screenWidth: Math.round(MathUtils.clamp(HTML_SCREEN.w * pxPerUnit, 260, 760)),
      restYaw: compact ? REST_YAW.compact : REST_YAW.wide,
    };
  }, [size.width, size.height]);

  useLayoutEffect(() => {
    camera.fov = FOV;
    camera.position.set(0, framing.targetY + 0.16, framing.cameraZ);
    camera.lookAt(0, framing.targetY, 0);
    camera.updateProjectionMatrix();
    onScreenWidth(framing.screenWidth);
    invalidate();
  }, [camera, framing, invalidate, onScreenWidth]);

  return framing.restYaw;
};

/** Slightly convex CRT glass: corners flat, centre bulging toward the viewer. */
const useScreenGeometry = () =>
  useMemo(() => {
    const geometry = new PlaneGeometry(SCREEN.w, SCREEN.h, 32, 26);
    const position = geometry.attributes.position;
    const halfW = SCREEN.w / 2;
    const halfH = SCREEN.h / 2;
    for (let index = 0; index < position.count; index++) {
      const x = position.getX(index) / halfW;
      const y = position.getY(index) / halfH;
      position.setZ(index, SCREEN.bulge * (1 - (x * x + y * y) / 2));
    }
    geometry.computeVertexNormals();
    return geometry;
  }, []);

/** Corners of the HTML screen in model space: top-left, top-right, bottom-right, bottom-left. */
const SCREEN_CORNERS = [
  [-1, 1],
  [1, 1],
  [1, -1],
  [-1, -1],
].map(([sx, sy]) => new Vector3((sx * HTML_SCREEN.w) / 2, SCREEN.y + (sy * HTML_SCREEN.h) / 2, HTML_SCREEN.z));

const corner = new Vector3();

/**
 * CSS `matrix3d` that maps a `width` x `height` element (transform-origin 0 0)
 * onto the projected quad: one flat element under one projective transform, so
 * paint, hit testing and text selection all agree.
 */
const quadMatrix = (quad: [number, number][], width: number, height: number) => {
  const [[x0, y0], [x1, y1], [x2, y2], [x3, y3]] = quad;
  const dx1 = x1 - x2;
  const dx2 = x3 - x2;
  const dx3 = x0 - x1 + x2 - x3;
  const dy1 = y1 - y2;
  const dy2 = y3 - y2;
  const dy3 = y0 - y1 + y2 - y3;
  const den = dx1 * dy2 - dx2 * dy1 || 1e-9;
  const g = (dx3 * dy2 - dx2 * dy3) / den;
  const h = (dx1 * dy3 - dx3 * dy1) / den;
  const a = x1 - x0 + g * x1;
  const b = x3 - x0 + h * x3;
  const d = y1 - y0 + g * y1;
  const e = y3 - y0 + h * y3;
  const m = [a / width, d / width, 0, g / width, b / height, e / height, 0, h / height, 0, 0, 1, 0, x0, y0, 0, 1];
  return `matrix3d(${m.map((value) => value.toFixed(8)).join(",")})`;
};

const projectScreen = (model: Group, camera: Camera, width: number, height: number) =>
  SCREEN_CORNERS.map((point): [number, number] => {
    corner.copy(point);
    model.localToWorld(corner).project(camera);
    return [((corner.x + 1) / 2) * width, ((1 - corner.y) / 2) * height];
  });

interface ConsoleModelProps {
  screenRef: RefObject<HTMLElement | null>;
  yaw: number;
  kick: number;
  reducedMotion: boolean;
  onReady: () => void;
}

/** A turn in progress: the yaw moves from `from` to `to` in discrete steps. */
interface Turn {
  from: number;
  to: number;
  start: number;
}

/** Yaw of a turn at `now`: quantised to CONSOLE_TURN_STEPS positions, like a stepper motor. */
const steppedYaw = (turn: Turn, now: number) => {
  const progress = Math.min(1, (now - turn.start) / CONSOLE_TURN_MS);
  const step = progress >= 1 ? 1 : Math.floor(progress * CONSOLE_TURN_STEPS) / CONSOLE_TURN_STEPS;
  return { yaw: turn.from + (turn.to - turn.from) * step, done: progress >= 1 };
};

const ConsoleModel = ({ screenRef, yaw, kick, reducedMotion, onReady }: ConsoleModelProps) => {
  const group = useRef<Group>(null);
  const turn = useRef<Turn | null>(null);
  // The group's rotation is driven from here; the prop only sets the first pose.
  const [initialYaw] = useState(yaw);
  const reported = useRef(false);
  const invalidate = useThree((state) => state.invalidate);
  const screenGeometry = useScreenGeometry();
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === "dark";
  const colors = useMemo(
    () => ({
      enamel: token(isDark ? "dark.enamelBase" : "enamel.base"),
      shade: token(isDark ? "dark.enamelShade" : "enamel.shade"),
      deep: token(isDark ? "dark.enamelDeep" : "enamel.deep"),
      slot: token("slot"),
      glass: token("screen"),
      led: token("amber"),
    }),
    [isDark],
  );

  useEffect(() => {
    invalidate();
  }, [isDark, invalidate]);

  useEffect(() => () => screenGeometry.dispose(), [screenGeometry]);

  // Re-map the DOM screen whenever its size changes (new framing, fonts).
  useEffect(() => {
    const screen = screenRef.current;
    if (!screen || typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(() => invalidate());
    observer.observe(screen);
    return () => observer.disconnect();
  }, [screenRef, invalidate]);

  // A new target angle: step from the current pose to it (instantly with reduced motion).
  useEffect(() => {
    const model = group.current;
    if (!model) return;
    turn.current = reducedMotion ? null : { from: model.rotation.y, to: yaw, start: performance.now() };
    if (reducedMotion) model.rotation.y = yaw;
    invalidate();
  }, [yaw, reducedMotion, invalidate]);

  // A new node while already facing: jolt aside, then step back to the visitor.
  useEffect(() => {
    const model = group.current;
    if (!model || kick === 0 || reducedMotion) return;
    if (Math.abs(model.rotation.y - yaw) < 0.02) {
      turn.current = { from: yaw - KICK_YAW, to: yaw, start: performance.now() };
    }
    invalidate();
    // Only a new kick should trigger this, not a change of target angle.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [kick]);

  useFrame((state) => {
    const model = group.current;
    if (!model) return;
    if (turn.current) {
      const { yaw: next, done } = steppedYaw(turn.current, performance.now());
      model.rotation.y = next;
      if (done) turn.current = null;
      // frameloop="demand": keep asking for frames only while turning.
      else invalidate();
    }

    // Lay the DOM screen onto the glass for this frame.
    const screen = screenRef.current;
    if (!screen || !screen.offsetWidth) return;
    model.updateMatrixWorld();
    const quad = projectScreen(model, state.camera, state.size.width, state.size.height);
    screen.style.transform = quadMatrix(quad, screen.offsetWidth, screen.offsetHeight);
    if (!reported.current) {
      reported.current = true;
      requestAnimationFrame(onReady);
    }
  });

  const enamel = { color: colors.enamel, roughness: 0.62, metalness: 0 };

  return (
    <group ref={group} rotation-y={initialYaw}>
      {/* Front shell and the tapered rear housing behind it. */}
      <RoundedBox args={[BODY.w, BODY.h, BODY.d]} radius={0.055} smoothness={4}>
        <meshStandardMaterial {...enamel} />
      </RoundedBox>
      <RoundedBox args={[0.88, 1.08, 0.46]} radius={0.06} smoothness={4} position={[0, -0.06, -0.48]}>
        <meshStandardMaterial {...enamel} />
      </RoundedBox>
      {/* Base plinth. */}
      <RoundedBox args={[0.9, 0.05, 1.02]} radius={0.02} smoothness={2} position={[0, -BODY.h / 2 - 0.02, -0.2]}>
        <meshStandardMaterial color={colors.deep} roughness={0.7} />
      </RoundedBox>

      {/* Screen bezel: shade plate, a deep inner edge that reads as the recess, then the glass. */}
      <RoundedBox args={[0.95, 0.77, 0.03]} radius={0.028} smoothness={3} position={[0, SCREEN.y, FRONT_Z + 0.001]}>
        <meshStandardMaterial color={colors.shade} roughness={0.66} />
      </RoundedBox>
      <RoundedBox args={[0.905, 0.725, 0.032]} radius={0.02} smoothness={3} position={[0, SCREEN.y, FRONT_Z + 0.002]}>
        <meshStandardMaterial color={colors.deep} roughness={0.7} />
      </RoundedBox>
      <mesh geometry={screenGeometry} position={[0, SCREEN.y, SCREEN_Z]}>
        <meshStandardMaterial color={colors.glass} roughness={0.28} metalness={0.1} />
      </mesh>

      {/* Lower front: grille grooves, floppy drive with its signal lamp, and the chin groove. */}
      {Array.from({ length: 5 }, (_, index) => (
        <mesh key={index} position={[-0.27, -0.29 - index * 0.03, FRONT_Z + 0.002]}>
          <boxGeometry args={[0.2, 0.009, 0.006]} />
          <meshStandardMaterial color={colors.deep} roughness={0.8} />
        </mesh>
      ))}
      <mesh position={[0.2, -0.35, FRONT_Z + 0.003]}>
        <boxGeometry args={[0.32, 0.06, 0.008]} />
        <meshStandardMaterial color={colors.shade} roughness={0.66} />
      </mesh>
      <mesh position={[0.23, -0.35, FRONT_Z + 0.006]}>
        <boxGeometry args={[0.22, 0.014, 0.008]} />
        <meshStandardMaterial color={colors.slot} roughness={0.9} />
      </mesh>
      <mesh position={[0.075, -0.35, FRONT_Z + 0.006]}>
        <boxGeometry args={[0.018, 0.018, 0.008]} />
        <meshStandardMaterial color={colors.led} emissive={colors.led} emissiveIntensity={0.6} />
      </mesh>
      <mesh position={[0, -0.53, FRONT_Z + 0.001]}>
        <boxGeometry args={[0.88, 0.006, 0.004]} />
        <meshStandardMaterial color={colors.deep} roughness={0.8} />
      </mesh>
    </group>
  );
};

export interface ConsoleSceneProps {
  /**
   * The DOM terminal, positioned over the canvas at top-left with
   * `transform-origin: 0 0`; the scene maps it onto the glass every frame.
   */
  screenRef: RefObject<HTMLElement | null>;
  /** Pixel width the screen element should have for ~1:1 text at this framing. */
  onScreenWidth: (width: number) => void;
  /** Turned toward the visitor instead of the three-quarter rest pose. */
  facing: boolean;
  /** Increments on each node activation. */
  kick: number;
  reducedMotion: boolean;
  onReady: () => void;
}

const Rig = ({ screenRef, onScreenWidth, facing, kick, reducedMotion, onReady }: ConsoleSceneProps) => {
  const restYaw = useFraming(onScreenWidth);
  const yaw = facing || reducedMotion ? 0 : restYaw;
  return <ConsoleModel screenRef={screenRef} yaw={yaw} kick={kick} reducedMotion={reducedMotion} onReady={onReady} />;
};

/**
 * WebGL rendition of the console. Renders on demand only (idle costs no
 * frames) and caps the pixel ratio; the terminal itself stays HTML.
 */
const ConsoleScene = (props: ConsoleSceneProps) => {
  const lights = useMemo(
    () => ({ sky: token("paper"), ground: token("enamel.deep"), shadow: token("ink") }),
    [],
  );

  return (
    <Canvas
      frameloop="demand"
      dpr={[1, 1.75]}
      flat
      camera={{ fov: FOV, near: 0.1, far: 20, position: [0, 0, 4] }}
      gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
    >
      <hemisphereLight args={[lights.sky, lights.ground, 1.5]} />
      <directionalLight position={[-2.4, 3, 3.2]} intensity={1.7} />
      <directionalLight position={[2.8, 0.6, 1.2]} intensity={0.95} />
      <Rig {...props} />
      <ContactShadows
        position={[0, -BODY.h / 2 - 0.046, -0.1]}
        scale={2.4}
        blur={2.4}
        far={0.8}
        opacity={0.3}
        resolution={512}
        color={lights.shadow}
      />
    </Canvas>
  );
};

export default ConsoleScene;
