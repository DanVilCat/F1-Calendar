"use client";

import { useEffect } from "react";
import Image from "next/image";

const CLAVE = "f1calendar:intro-vista";

/**
 * El script del <head> (layout.tsx) decide antes de pintar si se muestra.
 * Aquí solo se gestiona el cierre: guardar la marca y retirar el atributo.
 */
export function IntroLoader() {
  useEffect(() => {
    const raiz = document.documentElement;
    if (raiz.dataset.intro !== "mostrar") return;

    const intro = document.getElementById("intro");
    const terminar = () => {
      try {
        localStorage.setItem(CLAVE, "1");
      } catch {}
      delete raiz.dataset.intro;
    };
    const alAcabar = (e: AnimationEvent) => {
      if (e.animationName === "intro-salida") terminar();
    };

    intro?.addEventListener("animationend", alAcabar);
    intro?.addEventListener("click", terminar);
    const seguridad = window.setTimeout(terminar, 3500);

    return () => {
      intro?.removeEventListener("animationend", alAcabar);
      intro?.removeEventListener("click", terminar);
      window.clearTimeout(seguridad);
    };
  }, []);

  return (
    <div id="intro" aria-hidden="true">
      <Image className="intro-logo" src="/img/f1-logo-blanco.png" alt="" width={773} height={256} priority />
      <div className="intro-linea" />
    </div>
  );
}
