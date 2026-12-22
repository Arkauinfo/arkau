import { notFound } from "next/navigation";
import SiteHeader from "../../../components/SiteHeader";
import Signup from "../../../components/Signup";
import AddButton from "../../../components/AddButton";
import Gallery from "../../../components/Gallery";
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

  return (
    <main className={s.page}>
      <SiteHeader />
      <div className={s.wrap}>
        <div className={s.pdp}>
          <Gallery images={p.images} tint={p.tint} name={p.name} />
          <aside className={s.info}>
            <div className={s.phead}>
              <div>
                <h1 className={s.title}>{p.name}</h1>
                <p className={s.status}>{p.price ?? "$$"}{p.status !== "available" && <span className={s.dim}>{p.status === "sold-out" ? "Sold out" : "Coming soon"}</span>}</p>
              </div>
              <AddButton product={p} />
            </div>
            {p.status === "sold-out" && (<><p className={s.note}>This one has sold out. Get an email if it comes back.</p><Signup source={`restock-${p.slug}`} label="Notify me" /></>)}
            {p.status === "coming-soon" && <Signup source={`launch-${p.slug}`} label="Notify me" />}
            <p className={p.status !== "available" ? s.divided : undefined}>{p.blurb}</p>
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
