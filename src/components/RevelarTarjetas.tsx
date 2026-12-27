"use client";

import { useEffect, useLayoutEffect } from "react";

/** Tarjetas que ya se han mostrado en esta visita: al volver a la portada no se repite la animación. */
const reveladas = new Set<string>();

const useEfectoTemprano = typeof window !== "undefined" ? useLayoutEffect : useEffect;

/**
 * Hace que las tarjetas de circuitos vayan apareciendo al hacer scroll, la primera vez.
 * La primera fila no se anima.
 * - Las que entran a la vez en pantalla lo hacen escalonadas (izquierda a derecha, fila a fila).
 * - Espera a que termine la pantalla de carga antes de empezar.
 * - Con "reducir movimiento" no hace nada (las tarjetas se ven siempre).
 */
export function RevelarTarjetas() {
  // Antes de pintar: la primera fila y las que ya se vieron se muestran directamente, sin animación.
  useEfectoTemprano(() => {
    const tarjetas = Array.from(document.querySelectorAll<HTMLElement>(".circuito"));
    if (tarjetas.length === 0) return;
    const filaSuperior = tarjetas[0].offsetTop;
    tarjetas.forEach((el) => {
      const primeraFila = Math.abs(el.offsetTop - filaSuperior) < 8;
      const yaVista = el.dataset.slug ? reveladas.has(el.dataset.slug) : false;
      if (primeraFila || yaVista) {
        el.classList.add("visible", "sin-animacion");
        if (el.dataset.slug) reveladas.add(el.dataset.slug);
      }
    });
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const raiz = document.documentElement;
    const pendientes = Array.from(document.querySelectorAll<HTMLElement>(".circuito:not(.visible)"));
    if (pendientes.length === 0) return;

    let observador: IntersectionObserver | null = null;
    let esperaCarga: MutationObserver | null = null;
    let cancelado = false;

    const empezar = () => {
      if (cancelado) return;
      observador = new IntersectionObserver(
        (entradas) => {
          const nuevas = entradas
            .filter((e) => e.isIntersecting)
            .map((e) => e.target as HTMLElement)
            .sort((a, b) => {
              const ra = a.getBoundingClientRect();
              const rb = b.getBoundingClientRect();
              return Math.abs(ra.top - rb.top) > 8 ? ra.top - rb.top : ra.left - rb.left;
            });
          nuevas.forEach((el, i) => {
            el.style.setProperty("--retardo", `${i * 90}ms`);
            el.classList.add("visible");
            if (el.dataset.slug) reveladas.add(el.dataset.slug);
            observador?.unobserve(el);
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
      );
      pendientes.forEach((el) => observador!.observe(el));
    };

    // Durante las pantallas de carga la página está tapada: se espera a que terminen.
    const tapada = () => raiz.dataset.intro === "mostrar" || Boolean(raiz.dataset.carga);
    if (!tapada()) {
      empezar();
    } else {
      esperaCarga = new MutationObserver(() => {
        if (!tapada()) {
          esperaCarga?.disconnect();
          empezar();
        }
      });
      esperaCarga.observe(raiz, { attributes: true, attributeFilter: ["data-intro", "data-carga"] });
    }

    return () => {
      cancelado = true;
      observador?.disconnect();
      esperaCarga?.disconnect();
    };
  }, []);

  return null;
}
