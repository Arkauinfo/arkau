import { notFound } from "next/navigation";
import SiteHeader from "../../../components/SiteHeader";
import Signup from "../../../components/Signup";
import AddButton from "../../../components/AddButton";
import Recommended from "../../../components/Recommended";
import Footer from "../../../components/Footer";
import { bySlug, products } from "../../../lib/products";
import s from "../../../components/site.module.css";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

const SPECS = ["Materials", "Dimensions", "Care", "Shipping"] as const;

export default async function Product({ params }: { params: Promise<{ slug: string }> }) {
  const p = bySlug((await params).slug);
  if (!p) notFound();
  const shots = p.images.length ? p.images : [null, null, null];

  return (
    <main className={s.page}>
      <SiteHeader />
      <div className={s.wrap}>
        <h1 className={s.title}>{p.name}</h1>
        <p className={s.status}>{p.price ?? "$$"}{p.status !== "available" && <span className={s.dim}>{p.status === "sold-out" ? "Sold out" : "Coming soon"}</span>}</p>
        <div className={s.pdp}>
          <div className={s.stack}>
            {shots.map((src, i) => (
              <div key={i} className={s.shot} style={{ background: p.tint }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                {src && <img src={src} alt={`${p.name}, view ${i + 1}`} />}
              </div>
            ))}
          </div>
          <aside className={s.info}>
            <p>{p.blurb}</p>
            {p.status === "sold-out" && (<><p className={s.note}>This one has sold out. Get an email if it comes back.</p><Signup source={`restock-${p.slug}`} label="Notify me" /></>)}
            {p.status === "coming-soon" && <Signup source={`launch-${p.slug}`} label="Notify me" />}
            <div className={s.facts}>
              {SPECS.map((k) => (
                <section key={k} className={s.fact}>
                  <h3>{k}</h3>
                  <p>{p.specs?.[k] ?? "Details coming soon."}</p>
                  {k === "Materials" && (
                    <div className={s.macro} style={{ background: p.tint }}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      {p.macro ? <img src={p.macro} alt={`${p.name}, material detail`} /> : <span>Macro photo</span>}
                    </div>
                  )}
                </section>
              ))}
            </div>
            <div className={s.addRow}><AddButton product={p} /></div>
          </aside>
        </div>
        <section className={s.process}>
          <h2>How it's made</h2>
          <p>Process photos and video go here.</p>
        </section>
        <Recommended current={p.slug} />
      </div>
      <Footer />
    </main>
  );
}
