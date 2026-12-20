"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

export function Header() {
  const [conFondo, setConFondo] = useState(false);

  useEffect(() => {
    let pendiente = false;
    const actualizar = () => {
      pendiente = false;
      setConFondo(window.scrollY > 24);
    };
    const alScroll = () => {
      if (pendiente) return;
      pendiente = true;
      requestAnimationFrame(actualizar);
    };
    actualizar();
    window.addEventListener("scroll", alScroll, { passive: true });
    return () => window.removeEventListener("scroll", alScroll);
  }, []);

  return (
    <header className={`barra-superior${conFondo ? " barra-con-fondo" : ""}`}>
      <div className="barra-izquierda">
        <a className="marca" href="#inicio" aria-label="Motor Calendar, inicio">
          <Image src="/img/f1-logo-blanco.png" alt="Fórmula 1" width={773} height={256} priority />
          <span>
            CALENDAR<span className="marca-punto">.</span>
          </span>
        </a>

        <nav className="menu-principal" aria-label="Principal">
          <button type="button">FORMULA 1</button>
          <button type="button">MOTO GP</button>
        </nav>
      </div>
    </header>
  );
}
