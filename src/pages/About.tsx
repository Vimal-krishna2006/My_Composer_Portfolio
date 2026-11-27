import { Layout } from "../components/Layout";
import { CtaLink } from "../components/ui";
import { about } from "../config/content";

export function About() {
  const [a, b, c] = about.headline;
  return (
    <Layout page="about">
      <main className="relative z-10 px-5 pb-12 md:px-10 lg:px-14">
        <div className="grid border-t border-white/20 pt-10 lg:grid-cols-[0.72fr_1.28fr] lg:gap-20 lg:pt-16">
          <aside className="mb-12 flex min-h-52 items-end lg:min-h-[560px]">
            <p className="border-l border-white/40 pl-4 text-[9px] uppercase tracking-[0.22em] text-white/70">{about.caption}</p>
          </aside>
          <section>
            <p className="mb-8 text-[10px] uppercase tracking-[0.25em] text-[#c1c0b8]">{about.eyebrow}</p>
            <h1 className="font-serif text-[clamp(3.2rem,6.8vw,7rem)] leading-[0.92] tracking-[-0.045em]">
              {a} <span className="italic text-[#d4ad76]">{b}</span> {c}
            </h1>
            <div className="mt-12 grid gap-8 border-t border-white/20 pt-7 text-sm leading-7 text-[#c1c0b8] md:grid-cols-2">
              {about.paragraphs.map((p) => <p key={p}>{p}</p>)}
            </div>
            <dl className="mt-12 flex flex-wrap gap-x-12 gap-y-6 border-y border-white/20 py-6">
              {about.facts.map(([k, v]) => (
                <div key={k}>
                  <dt className="mb-2 text-[9px] uppercase tracking-[0.2em] text-[#c1c0b8]">{k}</dt>
                  <dd className="font-serif text-lg">{v}</dd>
                </div>
              ))}
            </dl>
            <CtaLink href="#/enquire" className="mt-9">{about.cta}</CtaLink>
          </section>
        </div>
      </main>
    </Layout>
  );
}
