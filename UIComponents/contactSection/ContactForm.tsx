"use client";

import { Field, HStack, Input, Text, Textarea, VStack, type SystemStyleObject } from '@chakra-ui/react';
import { useActionState, useEffect } from 'react';
import { useFormStatus } from 'react-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { LuArrowRight } from 'react-icons/lu';
import { FormState, sendContactFormAction } from '@/features/portfolio/application/action/sendContactEMail.action';
import { toaster } from '@/components/ui/toaster';
import { SignalButton } from '../shared/SignalButton';

const contactSchema = z.object({
  email: z.email({ message: 'Por favor, introduce un email válido.' }),
  message: z.string().min(10, { message: 'El mensaje debe tener al menos 10 caracteres.' }),
});

type ContactFormValues = z.infer<typeof contactSchema>;

interface ContactFormProps {
  /** Shows a cancel button and is called after a successful send (e.g. to close the form). */
  onCancel?: () => void;
}

// Thin-ruled field: square ink outline on the paper, hazard rule on focus or error.
const fieldStyles: SystemStyleObject = {
  borderRadius: '0',
  borderWidth: '1px',
  borderStyle: 'solid',
  borderColor: 'ink',
  bg: 'transparent',
  color: 'ink',
  fontFamily: 'body',
  fontSize: 'md',
  paddingInline: '3',
  _placeholder: { color: 'muted' },
  _hover: { borderColor: 'ink' },
  _focusVisible: {
    borderColor: 'accent',
    outline: '2px solid',
    outlineColor: 'accent',
    outlineOffset: '2px',
    boxShadow: 'none',
  },
  _invalid: { borderColor: 'accent', boxShadow: 'none' },
};

const errorStyles: SystemStyleObject = {
  fontFamily: 'mono',
  fontSize: '0.8125rem',
  letterSpacing: '0.06em',
  color: 'accent',
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <SignalButton type="submit" loading={pending} trailing={<LuArrowRight aria-hidden="true" />}>
      Enviar mensaje
    </SignalButton>
  );
}

export const ContactForm = ({ onCancel }: ContactFormProps) => {
  const initialState: FormState = { status: 'idle', message: '' };
  const [state, formAction] = useActionState(sendContactFormAction, initialState);

  const {
    register,
    formState: { errors: clientErrors },
    reset,
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
  });

  useEffect(() => {
    if (state.status === 'success') {
      setTimeout(() => {
        toaster.create({
          title: "Mensaje enviado",
          description: "Gracias por contactarme. Te responderé pronto.",
          type: "success",
          duration: 7000,
          closable: true,
        });
      }, 0);
      onCancel?.();
      reset();
    }
    if (state.status === 'error' && !state.errors) {
      setTimeout(() => {
        toaster.create({
          title: "Error al enviar",
          description: state.message,
          type: "error",
          duration: 5000,
          closable: true,
        });
      }, 0);
    }
  }, [state, onCancel, reset]);

  return (
    <form action={formAction}>
      <VStack gap="5" align="stretch">
        <Field.Root invalid={!!clientErrors.email || !!state.errors?.email}>
          <Field.Label textStyle="label">Tu correo</Field.Label>
          <Input {...register('email')} type="email" autoComplete="email" css={fieldStyles} />
          <Field.ErrorText css={errorStyles}>
            {clientErrors.email?.message || state.errors?.email?.[0]}
          </Field.ErrorText>
        </Field.Root>

        <Field.Root invalid={!!clientErrors.message || !!state.errors?.message}>
          <Field.Label textStyle="label">Mensaje</Field.Label>
          <Textarea {...register('message')} rows={4} css={{ ...fieldStyles, paddingBlock: '2', resize: 'vertical' }} />
          <Field.ErrorText css={errorStyles}>
            {clientErrors.message?.message || state.errors?.message?.[0]}
          </Field.ErrorText>
        </Field.Root>

        <HStack justify={onCancel ? "space-between" : "flex-end"} gap="3" flexWrap="wrap">
          {onCancel && <SignalButton onClick={onCancel}>Cancelar</SignalButton>}
          <SubmitButton />
        </HStack>

        {state.status === 'error' && (
          <Text role="alert" css={errorStyles}>{state.message}</Text>
        )}
      </VStack>
    </form>
  );
};
