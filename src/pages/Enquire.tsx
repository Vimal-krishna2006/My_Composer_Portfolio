import { useState, type FormEvent } from "react";
import { Layout } from "../components/Layout";
import { Arrow } from "../components/ui";
import { enquire, site } from "../config/content";

type Status = "idle" | "sending" | "sent" | "error";

export function Enquire() {
  const [status, setStatus] = useState<Status>("idle");
  const [a, b, c] = enquire.headline;

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    setStatus("sending");
    if (!site.formEndpoint) {
      const body = [...data].map(([k, v]) => `${k}: ${v}`).join("\n");
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent("Project enquiry")}&body=${encodeURIComponent(body)}`;
      return setStatus("sent");
    }
    try {
      const res = await fetch(site.formEndpoint, { method: "POST", body: data, headers: { Accept: "application/json" } });
      setStatus(res.ok ? "sent" : "error");
    } catch {
      setStatus("error");
    }
  };

  return (
    <Layout page="enquire">
      <main className="relative z-10 px-5 pb-14 pt-10 md:px-10 lg:px-14 lg:pt-16">
        <div className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
          <section>
            <p className="mb-7 text-[10px] uppercase tracking-[0.25em] text-[#aaa99f]">{enquire.eyebrow}</p>
            <h1 className="font-serif text-[clamp(4rem,8vw,8rem)] leading-[0.82] tracking-[-0.05em]">
              {a}
              <br />
              <span className="italic text-[#d4ad76]">{b}</span>
              <br />
              {c}
            </h1>
            <p className="mt-10 max-w-sm text-sm leading-6 text-[#aaa99f]">{enquire.blurb}</p>
          </section>

          {status === "sent" ? (
            <section className="flex min-h-[430px] flex-col items-start justify-center border-y border-white/15" role="status">
              <p className="mb-5 text-[10px] uppercase tracking-[0.25em] text-[#d4ad76]">{enquire.successEyebrow}</p>
              <h2 className="font-serif text-5xl tracking-[-0.04em] md:text-7xl">{enquire.successTitle}</h2>
              <p className="mt-5 max-w-md text-sm leading-6 text-[#aaa99f]">{enquire.successBody}</p>
              <button onClick={() => setStatus("idle")} className="mt-9 border-b border-white/40 pb-2 text-[10px] uppercase tracking-[0.2em]">
                Send another enquiry
              </button>
            </section>
          ) : (
            <form onSubmit={submit} className="grid content-start gap-x-8 sm:grid-cols-2">
              <label className="form-field">
                <span>Your name *</span>
                <input required name="name" placeholder="Name" autoComplete="name" />
              </label>
              <label className="form-field">
                <span>Email address *</span>
                <input required type="email" name="email" placeholder="you@studio.com" autoComplete="email" />
              </label>
              <label className="form-field">
                <span>Project type</span>
                <select name="type" defaultValue="">
                  <option value="" disabled>Select one</option>
                  {enquire.projectTypes.map((t) => <option key={t}>{t}</option>)}
                </select>
              </label>
            
              <label className="form-field sm:col-span-2">
                <span>Tell me about the project *</span>
                <textarea required name="message" rows={4} placeholder="The idea, the feeling, the practical details..." />
              </label>
              {status === "error" && (
                <p role="alert" className="pt-5 text-sm text-[#e0a08a] sm:col-span-2">
                  {enquire.errorBody} <a className="underline" href={`mailto:${site.email}`}>{site.email}</a>.
                </p>
              )}
              <button
                type="submit"
                disabled={status === "sending"}
                className="group mt-7 flex items-center justify-between border-b border-[#d4ad76] pb-4 text-left text-[10px] uppercase tracking-[0.23em] text-[#d4ad76] disabled:opacity-50 sm:col-span-2"
              >
                {status === "sending" ? "Sending…" : "Send enquiry"}
                <span className="transition-transform group-hover:translate-x-2"><Arrow /></span>
              </button>
            </form>
          )}
        </div>
      </main>
    </Layout>
  );
}
