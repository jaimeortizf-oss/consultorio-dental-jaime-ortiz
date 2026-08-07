"use client";

import { useSyncExternalStore } from "react";

// Store mínimo (sin dependencias) para comunicar la tarjeta de servicio elegida
// con el formulario de agendamiento, sin acoplar ambos componentes entre sí.
let selectedServiceId: string | null = null;
const listeners = new Set<() => void>();

export function selectServiceAndScroll(serviceId: string) {
  selectedServiceId = serviceId;
  listeners.forEach((listener) => listener());

  const form = document.getElementById("agendar");
  form?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export function useSelectedServiceId() {
  return useSyncExternalStore(
    (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    () => selectedServiceId,
    () => null,
  );
}
