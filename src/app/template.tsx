/** Se vuelve a montar en cada navegación: transición de entrada breve entre páginas. */
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="pagina-entrada">{children}</div>;
}
