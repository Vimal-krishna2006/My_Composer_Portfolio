import { Layout } from "../components/Layout";
import { CtaLink } from "../components/ui";
import { home } from "../config/content";

export function Home() {
  const [a, b, c] = home.headline;
  return (
    <Layout page="home">
      <main className="home-grid min-h-[calc(100svh-5rem)] md:min-h-[calc(100svh-6rem)]">
        <section className="relative z-10 flex min-h-[calc(100svh-5rem)] flex-col justify-between px-5 pb-7 pt-12 md:min-h-[calc(100svh-6rem)] md:px-10 md:pb-10 lg:px-14 lg:pt-20">
        <div>
          <p className="mb-6 text-[10px] uppercase tracking-[0.28em] text-[#c1c0b8]">{home.eyebrow}</p>
          <h1 className="max-w-5xl font-serif text-[clamp(4.3rem,10vw,10rem)] leading-[0.78] tracking-[-0.055em]">
            {a}
            <br />
            <span className="ml-[12vw] italic">{b}</span> {c}
          </h1>
        </div>
        <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
          <p className="max-w-sm text-sm leading-6 text-[#c1c0b8]">{home.blurb}</p>
          <CtaLink href="#/works" className="border-b border-white/50 pb-3">{home.cta}</CtaLink>
        </div>
        </section>
      </main>
    </Layout>
  );
}
