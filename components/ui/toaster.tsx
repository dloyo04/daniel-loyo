"use client"

import {
  Toaster as ChakraToaster,
  Portal,
  Spinner,
  Stack,
  Toast,
  createToaster,
} from "@chakra-ui/react"
import { LuX } from "react-icons/lu"


type StatusType = keyof typeof statusStyles;

export const toaster = createToaster({
  placement: "bottom-end",
  pauseOnPageIdle: true,
  gap: 16,
})

// Status reads from the frame color; the title and description carry the meaning.
const statusStyles = {
  success: { borderColor: "signal.cobalt" },
  error: { borderColor: "accent" },
  warning: { borderColor: "signal.amber" },
  info: { borderColor: "ink" },
  loading: { borderColor: "rule" },
}

export const Toaster = () => {
  return (
    <Portal>
      <ChakraToaster toaster={toaster} insetInline={{ mdDown: "4" }}>
        {(toast) => {
          const type = (toast.type ?? "info") as StatusType
          const styles = statusStyles[type]
          
          return (
            <Toast.Root
              width={{ base: "auto", sm: "sm" }} 
              bg="ground"
              color="ink"
              p={4}
              borderRadius="0"
              boxShadow="none"
              borderWidth="1.5px"
              borderStyle="solid"
              borderColor={styles?.borderColor}
            >
              {toast.type === "loading" ? (
                <Spinner size="sm" />
              ) : null}

              <Stack gap="1" flex="1" maxWidth="100%">
                {toast.title && (
                  <Toast.Title textStyle="h3">{toast.title}</Toast.Title>
                )}
                {toast.description && (
                  <Toast.Description textStyle="body">
                    {toast.description}
                  </Toast.Description>
                )}
              </Stack>
              {toast.action && (
                <Toast.ActionTrigger>{toast.action.label}</Toast.ActionTrigger>
              )}
              {toast.closable && (
                <Toast.CloseTrigger>
                  <LuX size="16px" />
                </Toast.CloseTrigger>
              )}
            </Toast.Root>
          )
        }}
      </ChakraToaster>
    </Portal>
  )
}