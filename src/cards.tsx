import { Check, Clock, MapPin, MessageCircle } from "lucide-react";
import { whatsappUrl } from "./logic.js";
import { PLACE } from "./site";

/** Whether the restaurant is open now by Indian time, worked out from its own hours. */
function openNow() {
  const now = new Date().toLocaleTimeString("en-GB", { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit" });
  return now >= PLACE.opens && now < PLACE.closes;
}

const ASK = ["Do you deliver to my area?", "Can you cater a birthday party?", "Is there a table free tonight?"];
const directions = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(PLACE.mapQuery)}`;

export function ContactCards() {
  const open = openNow();
  const card = "flex flex-col items-start rounded-3xl border border-line bg-white p-6 shadow-sm";
  const hello = (text: string) => whatsappUrl(PLACE.phone, `Hello ${PLACE.name}. ${text}`);
  return (
    <section className="wrap grid gap-5 py-14 lg:grid-cols-3">
      <div className={card} data-reveal>
        <Clock className="text-royal" aria-hidden />
        <h2 className="mt-3 text-2xl font-extrabold">Hours</h2>
        <p className="mt-2 text-lg">{PLACE.hoursText}</p>
        <p className="mt-auto flex items-center gap-2 pt-4 font-bold">
          <span className={`size-2.5 rounded-full ${open ? "bg-leaf" : "bg-muted"}`} aria-hidden />
          {open ? "Open now" : "Closed now. You can still send a request."}
        </p>
      </div>
      <div className={card} data-reveal>
        <MapPin className="text-royal" aria-hidden />
        <h2 className="mt-3 text-2xl font-extrabold">Address</h2>
        <p className="mt-2 text-lg text-muted">{PLACE.address}</p>
        <div className="mt-auto pt-4">
          <a className="btn btn-outline" href={directions} target="_blank" rel="noreferrer">Open in Google Maps</a>
        </div>
      </div>
      <div className={card} data-reveal>
        <MessageCircle className="text-royal" aria-hidden />
        <h2 className="mt-3 text-2xl font-extrabold">Ask on WhatsApp</h2>
        <p className="mt-2 text-muted">Tap a question, or write your own.</p>
        <ul className="mt-3 grid w-full gap-2">
          {ASK.map((q) => (
            <li key={q}>
              <a className="ask" href={hello(q)} target="_blank" rel="noreferrer"><Check size={16} aria-hidden className="shrink-0 text-royal" />{q}</a>
            </li>
          ))}
        </ul>
        <a className="btn btn-main mt-4" href={hello("I have a question.")} target="_blank" rel="noreferrer">Write my own</a>
      </div>
    </section>
  );
}
