"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

export function Header() {
  const [abierto, setAbierto] = useState(false);
  const contenedor = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!abierto) return;
    const fuera = (e: MouseEvent) => {
      if (!contenedor.current?.contains(e.target as Node)) setAbierto(false);
    };
    const tecla = (e: KeyboardEvent) => e.key === "Escape" && setAbierto(false);
    document.addEventListener("mousedown", fuera);
    document.addEventListener("keydown", tecla);
    return () => {
      document.removeEventListener("mousedown", fuera);
      document.removeEventListener("keydown", tecla);
    };
  }, [abierto]);

  return (
    <header className="barra-superior">
      <a className="marca" href="#inicio" aria-label="Motor Calendar, inicio">
        <Image src="/img/f1-logo-blanco.png" alt="Fórmula 1" width={773} height={256} priority />
        <span>
          CALENDAR<span className="marca-punto">.</span>
        </span>
      </a>

      <div className="menu-contenedor" ref={contenedor}>
        <button
          className="menu-boton"
          aria-label={abierto ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={abierto}
          aria-controls="menuNavegacion"
          onClick={() => setAbierto((v) => !v)}
        >
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            {abierto ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
        <nav className={`menu${abierto ? " menu-abierto" : ""}`} id="menuNavegacion" aria-hidden={!abierto}>
          <button type="button" tabIndex={abierto ? 0 : -1}>F1</button>
          <button type="button" tabIndex={abierto ? 0 : -1}>MotoGP</button>
        </nav>
      </div>
    </header>
  );
}
