import { Plus } from "lucide-react";
import type { ReactNode } from "react";
import { photo } from "./fx";

/** Three numbered steps joined by a line that fills as the section scrolls into view. */
export function Steps({ title, steps }: { title: string; steps: [string, string][] }) {
  return (
    <section className="wrap py-14">
      <h2 className="title" data-reveal>{title}</h2>
      <ol className="steps">
        {steps.map(([head, text], i) => (
          <li key={head} data-reveal>
            <span className="step-no">{i + 1}</span>
            <h3>{head}</h3>
            <p>{text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

/** Questions that open in place. Plain details and summary, so it works with a keyboard. */
export function Faq({ items }: { items: [string, string][] }) {
  return (
    <section className="wrap py-14">
      <h2 className="title" data-reveal>Common questions</h2>
      <div className="faq">
        {items.map(([q, a]) => (
          <details key={q} data-reveal>
            <summary>{q}<Plus size={20} aria-hidden /></summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

/** Closing call to action over a photo that drifts while scrolling. */
export function Band({ image, title, children }: { image: string; title: string; children: ReactNode }) {
  return (
    <section className="band">
      <div className="drift"><img src={photo(image)} alt="" loading="lazy" /></div>
      <div className="wrap band-text" data-reveal="zoom">
        <h2 className="title">{title}</h2>
        <div className="band-actions">{children}</div>
      </div>
    </section>
  );
}
