export function SectionHead({ title, lede, id }: { title: string; lede?: string; id?: string }) {
  return (
    <header className="section-head">
      <h2 id={id}>{title}</h2>
      {lede && <p>{lede}</p>}
    </header>
  );
}
