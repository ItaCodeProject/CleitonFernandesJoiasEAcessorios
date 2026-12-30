"use client";

import { useEffect, useRef } from "react";

/** Leva o foco ao primeiro campo com erro depois de enviar o formulário. */
export function useFocusFirstError(fieldErrors) {
  const formRef = useRef(null);

  useEffect(() => {
    if (!fieldErrors || Object.keys(fieldErrors).length === 0) return;
    const field = formRef.current?.querySelector('[aria-invalid="true"]');
    // Centraliza o campo na tela.
    field?.scrollIntoView({ block: "center" });
    field?.focus({ preventScroll: true });
  }, [fieldErrors]);

  return formRef;
}
