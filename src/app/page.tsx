import { Header } from "@/components/Header";
import { CircuitsSection } from "@/components/CircuitsSection";

export default function Home() {
  return (
    <>
      <main className="portada" id="inicio">
        <Header />

        <section className="contenido-portada">
          <div className="texto-portada">
            <p className="etiqueta">
              <span></span> TEMPORADA 2027
            </p>
            <h1>
              La temporada
              <br />
              <span>empieza aquí.</span>
            </h1>
            <p className="descripcion">
              Aquí puedes encontrar los horarios de toda la temporada.
              <br />
              Descubre el calendario 2027.
            </p>
            <a className="enlace-calendario" href="#calendario">
              <span>EXPLORAR CALENDARIO</span>
              <span className="flecha">↘</span>
            </a>
          </div>
        </section>

        <footer className="pie-portada">
          <div className="pie-indicador">
            <span className="indicador-linea"></span> CALENDARIO 2027
          </div>
          <p>
            PRÓXIMAMENTE <span>·</span> F1 &amp; MOTOGP
          </p>
          <a href="#inicio" className="scroll-arriba" aria-label="Volver arriba">
            ↑
          </a>
        </footer>
      </main>

      <CircuitsSection />
    </>
  );
}
