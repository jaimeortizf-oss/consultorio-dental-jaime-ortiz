"use client";

import { useState } from "react";
import { faq as defaultFaq, type FaqItem } from "@/data/faq";
import { ChevronDownIcon } from "@/components/icons";

interface FAQProps {
  items?: FaqItem[];
  title?: string;
  eyebrow?: string;
}

export function FAQ({
  items = defaultFaq,
  title = "Preguntas frecuentes",
  eyebrow = "Preguntas frecuentes",
}: FAQProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-card">
      <div className="mx-auto max-w-3xl px-5 py-20 sm:px-8 md:py-28">
        <div className="text-center">
          <span className="text-xs font-semibold tracking-wide text-accent uppercase">
            {eyebrow}
          </span>
          <h2 className="mt-2 font-heading text-3xl font-semibold text-foreground sm:text-4xl">
            {title}
          </h2>
        </div>

        <div className="mt-10 divide-y divide-border rounded-3xl border border-border bg-white">
          {items.map((item, index) => {
            const open = openIndex === index;
            return (
              <div key={item.pregunta}>
                <button
                  type="button"
                  onClick={() => setOpenIndex(open ? null : index)}
                  aria-expanded={open}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="font-heading text-base font-semibold text-foreground">
                    {item.pregunta}
                  </span>
                  <ChevronDownIcon
                    className={`h-5 w-5 shrink-0 text-brand transition-transform ${open ? "rotate-180" : ""}`}
                  />
                </button>
                <div
                  className={`grid transition-all duration-300 ${open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
                >
                  <div className="overflow-hidden">
                    <p className="px-6 pb-5 text-sm leading-relaxed text-foreground/65">
                      {item.respuesta}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
