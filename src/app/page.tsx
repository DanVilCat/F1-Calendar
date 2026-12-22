import { CircuitsSection } from "@/components/CircuitsSection";
import { PageLoader } from "@/components/PageLoader";

export default function Home() {
  return (
    <>
      <PageLoader soloTrasMarca />

      <main className="portada" id="inicio">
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

        <div className="portada-degradado" aria-hidden="true" />
      </main>

      <CircuitsSection />
    </>
  );
}
