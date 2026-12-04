import { LAYER_IDS, isLayerId, type LayerId } from '../../../domain/portfolio.types';

/**
 * Fallback only: stack layers inferred from a CMS record's tags, used while a
 * Sanity document has no explicit `layers` field. Keys are lowercase and list
 * only tags that unambiguously belong to one layer; anything else (TypeScript,
 * Docker, styling libraries, ...) maps to nothing rather than being guessed
 * into a claim.
 */
const TAG_LAYERS: Record<string, LayerId> = {
  'next.js': 'web',
  react: 'web',
  'react.js': 'web',
  'vue.js': 'web',
  vue: 'web',
  nuxt: 'web',
  ios: 'mobile',
  swift: 'mobile',
  android: 'mobile',
  flutter: 'mobile',
  dart: 'mobile',
  'react native': 'mobile',
  kotlin: 'mobile',
  ktor: 'mobile',
  kmp: 'mobile',
  sqldelight: 'mobile',
  'offline-first': 'mobile',
  nestjs: 'api',
  'node.js': 'api',
  express: 'api',
  'rest api': 'api',
  go: 'api',
  golang: 'api',
  python: 'api',
  javascript: 'api',
  aws: 'aws',
  lambdas: 'aws',
  lambda: 'aws',
  'aws glue': 'aws',
  glue: 'aws',
  s3: 'aws',
  microservices: 'aws',
  microservicios: 'aws',
  sql: 'data',
  sqlite: 'data',
  postgresql: 'data',
  mysql: 'data',
  typeorm: 'data',
  prisma: 'data',
  sap: 'erp',
  'sap erp': 'erp',
  'sap integration': 'erp',
  softland: 'erp',
  'softland erp': 'erp',
};

const inLayerOrder = (layers: Iterable<LayerId>): LayerId[] => {
  const set = new Set(layers);
  return LAYER_IDS.filter((id) => set.has(id));
};

/** Layers named by a record's tags; unmapped tags are ignored. */
export const layersFromTags = (tags: readonly string[]): LayerId[] =>
  inLayerOrder(tags.map((tag) => TAG_LAYERS[tag.trim().toLowerCase()]).filter((id): id is LayerId => Boolean(id)));

/**
 * A record's layers: the explicit `layers` field when the document has one
 * (unknown values dropped), otherwise the tag fallback.
 */
export const resolveLayers = (layers: readonly string[] | undefined, tags: readonly string[]): LayerId[] =>
  Array.isArray(layers) ? inLayerOrder(layers.filter(isLayerId)) : layersFromTags(tags);
