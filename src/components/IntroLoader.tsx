"use client";

import { useEffect } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { GRANDS_PRIX_2027 } from "@/data/calendar2027";
import { CIRCUIT_DETAILS } from "@/data/circuitDetails";

/**
 * El script del <head> (layout.tsx) decide antes de pintar si se muestra.
 * Aquí solo se gestiona el cierre: retirar el atributo.
 * Si la página que se carga es la de un circuito, el nombre del circuito
 * aparece debajo del logo.
 */
export function IntroLoader() {
  const pathname = usePathname();
  const gp = GRANDS_PRIX_2027.find((g) => g.slug in CIRCUIT_DETAILS && pathname === `/circuitos/${g.slug}`);
  const nombre = gp?.circuitName;

  useEffect(() => {
    const raiz = document.documentElement;
    if (raiz.dataset.intro !== "mostrar") return;

    const intro = document.getElementById("intro");
    const terminar = () => {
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
    <div id="intro" aria-hidden="true" className={nombre ? "intro-con-nombre" : undefined}>
      <div className="intro-bloque">
        <Image className="intro-logo" src="/img/f1-logo-blanco.png" alt="" width={773} height={256} priority />
        {nombre && <p className="intro-nombre">{nombre}</p>}
      </div>
      <div className="intro-linea" />
    </div>
  );
}
