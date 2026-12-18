import { lazy, Suspense, useState, type FormEvent } from "react";
import { Flame, MapPin, MessageCircle, Minus, Phone, Plus } from "lucide-react";
import { bookingMessage, cartLines, cartTotal, changeQty, orderMessage, whatsappUrl } from "./logic.js";
import { DEVELOPER, PLACE } from "./site";
import { PhotoStrip, Pic, photo, useFx, Words } from "./fx";
import { Band, Faq, Steps } from "./sections";
import { wants3D } from "./wants3d";

// Three.js is a separate file that only the visitors who get the 3D hero download.
const Hero3D = lazy(() => import("./Hero3D"));

const picks = PLACE.picks.flatMap((name) => PLACE.menu.flatMap((g) => g.items).filter((i) => i.name === name));
const directions = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(PLACE.mapQuery)}`;
const hello = whatsappUrl(PLACE.phone, `Hello ${PLACE.name}, I have a question.`);
const send = (text: string) => window.open(whatsappUrl(PLACE.phone, text), "_blank", "noopener");
const values = (e: FormEvent<HTMLFormElement>) => {
  e.preventDefault();
  return Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
};

type Line = { name: string; qty: number; amount: number };

/** Indian style mark: green dot for veg, red triangle for non-veg. */
function Mark({ veg }: { veg: boolean }) {
  return (
    <span role="img" aria-label={veg ? "Vegetarian" : "Non-vegetarian"} title={veg ? "Veg" : "Non-veg"}
      className={`grid size-4 shrink-0 place-items-center border-2 ${veg ? "border-leaf" : "border-chilli"}`}>
      <span className={veg ? "size-2 rounded-full bg-leaf" : "size-2 bg-chilli [clip-path:polygon(50%_0,100%_100%,0_100%)]"} />
    </span>
  );
}

export default function App() {
  useFx();
  const [show3D] = useState(wants3D);
  const [cart, setCart] = useState<Record<string, number>>({});
  const [vegOnly, setVegOnly] = useState(false);
  const lines = cartLines(PLACE.menu, cart) as Line[];
  const total = cartTotal(lines);
  const count = lines.reduce((n, l) => n + l.qty, 0);
  const today = new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" });
  const change = (name: string, delta: number) => setCart((c) => changeQty(c, name, delta));

  return (
    <>
      <p className="bg-ink px-4 py-2 text-center text-sm text-white">
        Sample website. Name, address, menu and prices are placeholders.
      </p>

      <header className="sticky top-0 z-20 bg-chilli/95 text-white backdrop-blur">
        <div className="wrap flex items-center justify-between gap-3 py-3">
          <a href="#top" className="flex items-center gap-2 text-2xl font-extrabold"><Flame aria-hidden />{PLACE.name}</a>
          <nav className="hidden gap-6 font-semibold md:flex">
            <a href="#menu">Menu</a><a href="#table">Book a table</a><a href="#visit">Visit</a>
          </nav>
          <a className="btn btn-light" href="#order">Order{count > 0 && ` (${count})`}</a>
        </div>
      </header>

      <section id="top" className="hero-photo flex min-h-[78svh] items-center py-14 text-white [--shade:linear-gradient(90deg,oklch(20%_0.06_28/0.92)_20%,oklch(20%_0.06_28/0.6)_60%,oklch(20%_0.06_28/0.25))]">
        <img src={photo("hero")} alt="" fetchPriority="high" />
        {show3D && <Suspense fallback={null}><Hero3D /></Suspense>}
        <div className="wrap relative grid items-center gap-10 lg:grid-cols-[3fr_2fr]">
          <div>
            <p className="font-bold uppercase tracking-widest text-haldi">{PLACE.tagline}</p>
            <h1 className="mt-4 max-w-3xl text-5xl font-extrabold leading-[1.05] text-balance md:text-7xl 2xl:text-8xl">
              <Words text="Ghar jaisa swaad, table par garam" />
            </h1>
            <p className="mt-5 max-w-xl text-lg text-white/90">
              {PLACE.hoursText}. Pick your dishes and send the order on WhatsApp.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a className="btn btn-light" href="#menu">See the menu</a>
              <a className="btn btn-ghost" href="#table">Book a table</a>
            </div>
          </div>
        </div>
      </section>

      <div className="py-4"><PhotoStrip names={["s1", "s2", "s3", "s4", "s5", "s6"]} /></div>

      <main>
        <section className="wrap py-14">
          <h2 className="title" data-reveal>House favourites</h2>
          <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {picks.map((i, n) => (
              <li key={i.name} data-reveal data-tilt className="overflow-hidden rounded-3xl border border-line bg-white shadow-sm">
                <Pic name={`p${n + 1}`} alt={i.name} className="aspect-[4/3]" />
                <div className="flex items-center gap-3 p-4">
                  <Mark veg={i.veg} />
                  <span className="min-w-0 flex-1 font-semibold">{i.name}
                    <span className="block text-sm font-normal text-muted">Rs {i.price}</span>
                  </span>
                  <button className="btn btn-outline" aria-label={`Add favourite ${i.name}`} onClick={() => change(i.name, 1)}>
                    {cart[i.name] > 0 ? `Added ${cart[i.name]}` : "Add"}
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section id="menu" className="wrap grid items-start gap-10 py-14 lg:grid-cols-[3fr_2fr]">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="title" data-reveal>Menu</h2>
              <label className="flex min-h-11 cursor-pointer items-center gap-2 font-semibold">
                <input type="checkbox" className="size-5 accent-leaf" checked={vegOnly} onChange={(e) => setVegOnly(e.target.checked)} />
                Veg only
              </label>
            </div>
            {PLACE.menu.map((group) => (
              <div key={group.section} className="mt-6" data-reveal>
                <h3 className="border-b-2 border-ink pb-1 text-xl font-bold">{group.section}</h3>
                <ul>
                  {group.items.filter((i) => !vegOnly || i.veg).map((i) => (
                    <li key={i.name} className="flex items-center gap-3 border-b border-line py-3">
                      <Mark veg={i.veg} />
                      <span className="min-w-0 flex-1 font-semibold">{i.name}
                        <span className="block text-sm font-normal text-muted">Rs {i.price}</span>
                      </span>
                      {cart[i.name] > 0 ? (
                        <span className="flex items-center gap-2">
                          <button className="btn size-11 p-0" aria-label={`Remove one ${i.name}`} onClick={() => change(i.name, -1)}><Minus size={16} aria-hidden /></button>
                          <span className="w-6 text-center font-bold tabular-nums">{cart[i.name]}</span>
                          <button className="btn size-11 p-0" aria-label={`Add one ${i.name}`} onClick={() => change(i.name, 1)}><Plus size={16} aria-hidden /></button>
                        </span>
                      ) : (
                        <button className="btn btn-outline" aria-label={`Add ${i.name}`} onClick={() => change(i.name, 1)}>Add</button>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <form id="order" className="grid scroll-mt-20 gap-4 rounded-3xl bg-white p-5 shadow-sm sm:p-6 lg:sticky lg:top-20"
            onSubmit={(e) => { const v = values(e); if (lines.length) send(orderMessage(PLACE.name, lines, { name: v.name, note: v.note })); }}>
            <h2 className="text-2xl font-extrabold">Your order</h2>
            {lines.length === 0 ? (
              <p className="text-muted">Nothing added yet. Press Add next to a dish.</p>
            ) : (
              <ul className="grid gap-1">
                {lines.map((l) => (
                  <li key={l.name} className="flex justify-between gap-3"><span>{l.qty} x {l.name}</span><span className="tabular-nums">Rs {l.amount}</span></li>
                ))}
                <li className="mt-2 flex justify-between border-t-2 border-ink pt-2 text-xl font-extrabold"><span>Total</span><span>Rs {total}</span></li>
              </ul>
            )}
            <label className="label">Your name
              <input className="field" name="name" required maxLength={60} pattern=".*\S.*" autoComplete="name" />
            </label>
            <label className="label">Note (optional)
              <textarea className="field min-h-16 py-2" name="note" maxLength={300} placeholder="Less spicy, pickup time" />
            </label>
            <button className="btn btn-red" type="submit" disabled={!lines.length}><MessageCircle size={18} aria-hidden />Send order on WhatsApp</button>
            <p className="text-sm text-muted">The restaurant confirms on WhatsApp. This website takes no payment and stores nothing.</p>
          </form>
        </section>

        <Steps title="How ordering works" steps={[
          ["Pick your dishes", "Press Add next to anything on the menu. The total updates as you go."],
          ["Send on WhatsApp", "One button opens WhatsApp with your order already written out."],
          ["We confirm", "The restaurant replies with the pickup or delivery time."],
        ]} />

        <section id="table" className="bg-haldi py-14">
          <form className="wrap grid gap-4 sm:grid-cols-2 lg:grid-cols-5 lg:items-end"
            onSubmit={(e) => { const v = values(e); send(bookingMessage(PLACE.name, v as { name: string; people: string; date: string; time: string })); }}>
            <h2 className="title sm:col-span-2 lg:col-span-5" data-reveal>Book a table</h2>
            <label className="label">Name
              <input className="field" name="name" required maxLength={60} pattern=".*\S.*" autoComplete="name" />
            </label>
            <label className="label">People
              <input className="field" name="people" type="number" required min={1} max={50} defaultValue={4} />
            </label>
            <label className="label">Date
              <input className="field" name="date" type="date" required min={today} defaultValue={today} />
            </label>
            <label className="label">Time
              <input className="field" name="time" type="time" required min={PLACE.opens} max={PLACE.closes} defaultValue="20:00" />
            </label>
            <button className="btn btn-red" type="submit">Request table</button>
          </form>
        </section>

        <Faq items={[
          ["Do you take online payment?", "No. This sample site takes no payment. Pay at the restaurant or on delivery."],
          ["Is the menu final?", "No. Dishes and prices here are samples. The real restaurant sets its own."],
          ["Can I book for a big group?", "Yes. Put the number of people in the form and add details on WhatsApp."],
          ["Are there veg options?", "Yes. Tick Veg only above the menu to hide everything else."],
        ]} />

        <Band image="band" title="Hungry yet?">
          <a className="btn btn-light" href="#menu">Order now</a>
          <a className="btn btn-ghost" href={directions} target="_blank" rel="noreferrer"><MapPin size={18} aria-hidden />Find us</a>
        </Band>

        <section id="visit" className="wrap py-14">
          <h2 className="title" data-reveal>Visit us</h2>
          <p className="mt-3 text-lg">{PLACE.hoursText}</p>
          <p className="text-muted">{PLACE.address}</p>
          <a className="btn btn-outline mt-4" href={directions} target="_blank" rel="noreferrer"><MapPin size={18} aria-hidden />Open in Google Maps</a>
        </section>
      </main>

      <footer className="bg-ink pb-24 pt-6 text-sm text-white/80 md:pb-6">
        <div className="wrap flex flex-wrap justify-between gap-3">
          <p>{PLACE.name}, {PLACE.tagline}</p>
          <p>
            Website by {DEVELOPER.phone
              ? <a className="font-bold text-haldi underline" href={whatsappUrl(DEVELOPER.phone, `I want a website like ${PLACE.name}.`)} target="_blank" rel="noreferrer">{DEVELOPER.name}</a>
              : <span className="font-bold">{DEVELOPER.name}</span>}
          </p>
        </div>
      </footer>

      <nav aria-label="Quick actions" className="fixed inset-x-0 bottom-0 flex gap-2 border-t border-line bg-white p-3 md:hidden">
        {PLACE.phone && <a className="btn btn-outline flex-1" href={`tel:+91${PLACE.phone}`}><Phone size={18} aria-hidden />Call</a>}
        <a className="btn btn-outline flex-1" href={hello} target="_blank" rel="noreferrer"><MessageCircle size={18} aria-hidden />WhatsApp</a>
        <a className="btn btn-red flex-1" href="#order">{count ? `${count} ${count === 1 ? "item" : "items"}, Rs ${total}` : "Order"}</a>
      </nav>
    </>
  );
}
