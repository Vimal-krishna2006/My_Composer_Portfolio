import { useState } from "react";
import { Layout } from "../components/Layout";
import { Player } from "../components/Player";
import { Img } from "../components/ui";
import { workImages } from "../config/images";
import { works } from "../config/content";
import { pieces } from "../data/works";

type ExitingItem = {
  uid: number;
  index: number;
};

function PieceContent({ piece }: { piece: (typeof pieces)[number] }) {
  return (
    <>
      <div className="mb-6 flex items-center gap-4">
        <span className="text-[10px] tracking-[0.24em] opacity-55">{piece.number}</span>
        <span className="h-px w-12 bg-current opacity-30" />
        <span className="text-[10px] uppercase tracking-[0.24em] opacity-55">{piece.type}</span>
      </div>
      <h2 className="max-w-4xl font-serif text-[clamp(3.8rem,8vw,8.5rem)] leading-[0.84] tracking-[-0.055em]">
        {piece.title}
      </h2>
      <p className="mt-7 max-w-lg text-sm leading-6 opacity-70 md:ml-[18%] md:mt-10">
        {piece.description}
      </p>
      <dl className="mt-8 grid max-w-2xl grid-cols-1 gap-5 border-t border-current/20 pt-5 sm:grid-cols-2 md:ml-[18%]">
        {[
          ["Dramatic arc", piece.arc],
          ["Sonic language", piece.language],
        ].map(([k, v]) => (
          <div key={k}>
            <dt className="mb-2 text-[8px] uppercase tracking-[0.2em] opacity-45">{k}</dt>
            <dd className="font-serif text-base">{v}</dd>
          </div>
        ))}
      </dl>
    </>
  );
}

export function Works() {
  const [active, setActive] = useState(0);
  const [exitingList, setExitingList] = useState<ExitingItem[]>([]);

  const piece = pieces[active];

  const handleSelect = (index: number) => {
    if (index === active) return;
    setExitingList((prev) => [...prev, { uid: Date.now() + Math.random(), index: active }]);
    setActive(index);
  };

  const handleExitEnd = (uid: number) => {
    setExitingList((prev) => prev.filter((item) => item.uid !== uid));
  };

  const backdrop = (
  <div className="work-backdrop" aria-hidden="true">
    {pieces.map((p, i) => (
      <Img
        key={p.image}
        file={workImages[p.image]}
        className={`work-background ${active === i ? "is-active" : ""}`}
        loading="eager"
      />
    ))}
  </div>
);

  return (
    <Layout page="works" backdrop={backdrop} className="work-theme">
      <main className="relative z-10 px-5 pb-8 md:px-10 lg:px-14">
        <div className="mb-8 flex items-end justify-between gap-4 border-b border-current/20 pb-4 md:mb-12">
          <p className="text-[10px] uppercase tracking-[0.24em] opacity-60">{works.label}</p>
          <p className="font-serif text-xl italic opacity-70">{works.tagline}</p>
        </div>
        <div className="grid min-h-[62vh] grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(300px,0.34fr)] lg:gap-16">
          <section className="flex flex-col justify-between">
            <div className="relative">
              {exitingList.map((item) => (
                <div
                  key={item.uid}
                  aria-hidden="true"
                  onAnimationEnd={() => handleExitEnd(item.uid)}
                  className="piece-exit pointer-events-none absolute inset-x-0 top-0 origin-top-left"
                >
                  <PieceContent piece={pieces[item.index]} />
                </div>
              ))}

              <div className="piece-enter" key={piece.title}>
                <PieceContent piece={piece} />
              </div>
            </div>

            <Player key={piece.title} piece={piece} />
          </section>

          <aside aria-label="Pieces" className="border-t border-current/20 pt-1 lg:border-l lg:border-t-0 lg:pl-8">
            {pieces.map((p, i) => (
              <button
                key={p.title}
                onClick={() => handleSelect(i)}
                aria-current={active === i}
                className={`piece-tab group flex w-full items-center justify-between border-b border-current/20 py-2.5 text-left ${active === i ? "active" : ""}`}
              >
                <span className="flex min-w-0 items-center gap-4">
                  <span className="text-[9px] opacity-45">{p.number}</span>
                  <span className="min-w-0">
                    <span className="block truncate font-serif text-base leading-5 md:text-lg">{p.title}</span>
                    <span className="block truncate text-[7px] uppercase tracking-[0.14em] opacity-55">{p.type}</span>
                  </span>
                </span>
                <span className="hidden text-[9px] uppercase tracking-[0.16em] opacity-0 transition-opacity group-hover:opacity-60 sm:block">
                  View
                </span>
              </button>
            ))}
            <div className="mt-7 flex justify-between gap-4 text-[9px] uppercase leading-5 tracking-[0.16em] opacity-55">
              <span>{piece.note}</span>
              <span className="shrink-0">{piece.year}</span>
            </div>
          </aside>
        </div>
      </main>
    </Layout>
  );
}