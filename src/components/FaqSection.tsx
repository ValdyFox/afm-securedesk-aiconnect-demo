import { useState } from "react";
import { faqs } from "@/config/site";

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="wrap">
      <div className="panel">
        <div className="tag-label">
          [<b>faq</b>] the questions people actually ask
        </div>
        <h2 className="sec-title line">Before you ask</h2>
        <div className="faq-list">
          {faqs.map((item, i) => {
            const open = openIndex === i;
            return (
              <div className="faq-item" key={item.q}>
                <button
                  className="faq-q"
                  aria-expanded={open}
                  onClick={() => setOpenIndex(open ? null : i)}
                >
                  <span>{item.q}</span>
                  <span className="sign">{open ? "−" : "+"}</span>
                </button>
                {open && <div className="faq-a">{item.a}</div>}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
