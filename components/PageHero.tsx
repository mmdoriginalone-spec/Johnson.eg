export default function PageHero({ title, sub }: { title: string; sub?: string }) {
  return (
    <section className="page-hero">
      <div className="container">
        <h1 data-split>{title}</h1>
        {sub && <p data-fade>{sub}</p>}
      </div>
    </section>
  );
}
