import { FormEvent, useState } from "react";
import { ArrowRight, Asterisk, Mail, MapPin, Phone, Send } from "lucide-react";
import { CONTACT } from "../data";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
    const body = encodeURIComponent(`${message}\n\n— ${name}\n${email}`);
    window.location.href = `mailto:${CONTACT.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="blueprint-dark relative overflow-hidden border-t border-line-paper bg-ink text-paper">
      {/* Colossal background word */}
      <span aria-hidden className="pointer-events-none absolute -top-4 left-1/2 -translate-x-1/2 select-none whitespace-nowrap font-display text-[24vw] leading-none text-paper/[0.04]">
        CONTACT
      </span>

      <div className="relative mx-auto max-w-[1600px] px-5 pb-20 pt-16 sm:px-8 sm:pt-24 lg:px-12">
        {/* Header */}
        <p className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.3em] text-paper/60">
          <Asterisk size={14} className="text-accent" /> ( 05 ) — Contact
        </p>

        <h2 className="mt-5 font-display uppercase leading-[0.92] tracking-tight">
          <span className="block text-[clamp(3rem,11vw,10rem)] text-paper">Let's make</span>
          <span className="block text-[clamp(3rem,11vw,10rem)] text-paper">
            something
          </span>
          <span className="block font-serif text-[clamp(2.6rem,9.4vw,8.6rem)] normal-case italic text-accent">
            unforgettable.
          </span>
        </h2>

        <div className="mt-12 grid gap-12 lg:mt-16 lg:grid-cols-12">
          {/* Channels */}
          <div className="lg:col-span-6">
            <a href={`mailto:${CONTACT.email}`} className="group block border-b border-paper/15 py-5">
              <span className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.3em] text-paper/50">
                <Mail size={12} className="text-accent" /> Email
              </span>
              <span className="link-sweep mt-1.5 inline-block break-all font-display text-[clamp(1.15rem,3.4vw,2.1rem)] uppercase leading-tight text-paper transition-colors group-hover:text-accent">
                {CONTACT.email}
              </span>
            </a>

            <a href={`tel:${CONTACT.phoneHref}`} className="group block border-b border-paper/15 py-5">
              <span className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.3em] text-paper/50">
                <Phone size={12} className="text-accent" /> Call
              </span>
              <span className="link-sweep mt-1.5 inline-block font-display text-[clamp(1.3rem,3.6vw,2.2rem)] uppercase leading-tight text-paper transition-colors group-hover:text-accent">
                {CONTACT.phone}
              </span>
            </a>

            <div className="border-b border-paper/15 py-5">
              <span className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.3em] text-paper/50">
                <MapPin size={12} className="text-accent" /> Location
              </span>
              <p className="mt-1.5 font-display text-[clamp(1.3rem,3.6vw,2.2rem)] uppercase leading-tight text-paper">
                Mumbai<span className="text-accent">,</span> India
                <span className="mt-1 block font-sans text-[10px] font-normal normal-case tracking-normal text-paper/45">
                  India Standard Time (UTC+5:30)
                </span>
              </p>
            </div>

            <p className="mt-6 max-w-sm text-[12px] leading-relaxed text-paper/55">
              I’m open to full-time art direction and video editing roles.
            </p>
          </div>

          {/* Form */}
          <form onSubmit={onSubmit} className="flex flex-col gap-4 rounded-2xl border border-line-paper bg-ink2 p-6 sm:p-8 lg:col-span-5 lg:col-start-8">
            <p className="font-mono text-[9px] uppercase tracking-[0.3em] text-paper/55">
              Role or project enquiry
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="flex flex-col gap-1.5">
                <span className="font-mono text-[8px] uppercase tracking-[0.25em] text-paper/45">Your name</span>
                <input
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ada Lovelace"
                  className="rounded-lg border border-paper/15 bg-ink px-4 py-3 text-sm text-paper placeholder:text-paper/25 focus:border-accent focus:outline-none"
                />
              </label>
              <label className="flex flex-col gap-1.5">
                <span className="font-mono text-[8px] uppercase tracking-[0.25em] text-paper/45">Your email</span>
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@brand.com"
                  className="rounded-lg border border-paper/15 bg-ink px-4 py-3 text-sm text-paper placeholder:text-paper/25 focus:border-accent focus:outline-none"
                />
              </label>
            </div>
            <label className="flex flex-col gap-1.5">
              <span className="font-mono text-[8px] uppercase tracking-[0.25em] text-paper/45">Tell me about the role or project</span>
              <textarea
                required
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="I’d like to talk about…"
                className="resize-none rounded-lg border border-paper/15 bg-ink px-4 py-3 text-sm text-paper placeholder:text-paper/25 focus:border-accent focus:outline-none"
              />
            </label>
            <button
              type="submit"
              className="group mt-1 flex items-center justify-between rounded-xl bg-accent px-6 py-4 text-left text-ink transition-all duration-300 hover:bg-paper"
            >
              <span className="font-display text-lg uppercase tracking-wide">
                Open email draft
              </span>
              <Send size={20} strokeWidth={2.2} className="transition-transform duration-300 group-hover:translate-x-1.5 group-hover:-translate-y-0.5" />
            </button>
            <p className="flex items-center justify-between font-mono text-[8px] uppercase tracking-[0.2em] text-paper/35">
              <span>Opens in your email app</span>
              <ArrowRight size={11} className="text-accent" />
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
