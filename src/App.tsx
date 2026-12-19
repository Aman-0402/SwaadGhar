import { lazy, Suspense, useState, type FormEvent, type ReactNode } from "react";
import { UtensilsCrossed, MapPin, MessageCircle, Minus, Phone, Plus } from "lucide-react";
import { bookingMessage, cartLines, cartTotal, changeQty, orderMessage, whatsappUrl } from "./logic.js";
import { DEVELOPER, PLACE } from "./site";
import { PhotoStrip, Pic, photo, useFx, Words } from "./fx";
import { Band, Faq, Gallery, Steps } from "./sections";
import { wants3D } from "./wants3d";
import { ContactCards } from "./cards";
import { Cloche } from "./Cloche";
import { href, page } from "./nav";
import { Marquee, Stats, useFlair } from "./flair";
import { MealPicker, STATS, WORDS } from "./extras";

// Three.js is a separate file that only the visitors who get the 3D hero download.
const Hero3D = lazy(() => import("./Hero3D"));

const startCart = () => Object.fromEntries((new URLSearchParams(location.search).get("add") ?? "").split("|").filter((n) => PLACE.menu.some((g) => g.items.some((i) => i.name === n))).map((n) => [n, 1]));
const picks = PLACE.picks.flatMap((name) => PLACE.menu.flatMap((g) => g.items).filter((i) => i.name === name));
const hello = whatsappUrl(PLACE.phone, `Hello ${PLACE.name}, I have a question.`);
const send = (text: string) => window.open(whatsappUrl(PLACE.phone, text), "_blank", "noopener");
const values = (e: FormEvent<HTMLFormElement>) => {
  e.preventDefault();
  return Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
};

type Line = { name: string; qty: number; amount: number };

const NAV = [["Home", ""], ["Menu", "menu/"], ["About", "about/"], ["Gallery", "gallery/"], ["Contact", "contact/"]] as const;
const current = { home: "", main: "menu/", about: "about/", gallery: "gallery/", contact: "contact/" }[page];

/** Indian style mark: green dot for veg, red triangle for non-veg. */
function Mark({ veg }: { veg: boolean }) {
  return (
    <span role="img" aria-label={veg ? "Vegetarian" : "Non-vegetarian"} title={veg ? "Veg" : "Non-veg"}
      className={`grid size-4 shrink-0 place-items-center border-2 ${veg ? "border-leaf" : "border-nonveg"}`}>
      <span className={veg ? "size-2 rounded-full bg-leaf" : "size-2 bg-nonveg [clip-path:polygon(50%_0,100%_100%,0_100%)]"} />
    </span>
  );
}

/** Banner and sticky header, shared by every page. */
function Header({ count }: { count: number }) {
  return (
    <>
      <header className="sticky top-0 z-20 bg-royal/95 text-white backdrop-blur">
        <div className="wrap flex items-center justify-between gap-3 py-3">
          <a href={href("")} className="flex items-center gap-2 font-display text-2xl font-semibold"><UtensilsCrossed aria-hidden />{PLACE.name}</a>
          <nav aria-label="Pages" className="hidden gap-6 font-semibold md:flex">
            {NAV.map(([label, slug]) => (
              <a key={label} href={href(slug)} aria-current={slug === current ? "page" : undefined} className="navlink">{label}</a>
            ))}
          </nav>
          <a className="btn btn-light" href={page === "main" ? "#order" : href("menu/#order")}>Order{count > 0 && ` (${count})`}</a>
        </div>
        <nav aria-label="Pages (phone)" className="wrap flex gap-5 overflow-x-auto pb-2 text-sm font-bold whitespace-nowrap md:hidden">
          {NAV.map(([label, slug]) => <a key={label} href={href(slug)} aria-current={slug === current ? "page" : undefined} className="navlink">{label}</a>)}
        </nav>
      </header>
    </>
  );
}

function Footer({ count, total }: { count: number; total: number }) {
  return (
    <>
      <footer className="bg-ink pb-24 pt-8 text-sm text-white/80 md:pb-8">
        <div className="wrap grid gap-6 md:grid-cols-3">
          <div>
            <p className="text-lg font-extrabold text-white">{PLACE.name}</p>
            <p>{PLACE.tagline}</p>
            <p className="mt-2">{PLACE.hoursText}</p>
          </div>
          <nav aria-label="Footer pages" className="flex flex-wrap gap-x-5 gap-y-1">
            {NAV.map(([label, slug]) => <a key={label} href={href(slug)} className="hover:underline">{label}</a>)}
          </nav>
          <p className="md:text-right">
            Website by {DEVELOPER.phone
              ? <a className="font-bold text-gold underline" href={whatsappUrl(DEVELOPER.phone, `I want a website like ${PLACE.name}.`)} target="_blank" rel="noreferrer">{DEVELOPER.name}</a>
              : <span className="font-bold">{DEVELOPER.name}</span>}
          </p>
        </div>
      </footer>

      <nav aria-label="Quick actions" className="fixed inset-x-0 bottom-0 flex gap-2 border-t border-line bg-white p-3 md:hidden">
        {PLACE.phone && <a className="btn btn-outline flex-1" href={`tel:+91${PLACE.phone}`}><Phone size={18} aria-hidden />Call</a>}
        <a className="btn btn-outline flex-1" href={hello} target="_blank" rel="noreferrer"><MessageCircle size={18} aria-hidden />WhatsApp</a>
        <a className="btn btn-main flex-1" href={page === "main" ? "#order" : href("menu/#order")}>{count ? `${count} ${count === 1 ? "item" : "items"}, Rs ${total}` : "Order"}</a>
      </nav>
    </>
  );
}

/** Short photo banner that opens every page except Home. */
function PageHead({ title, text, image = "band" }: { title: string; text: string; image?: string }) {
  return (
    <section className="hero-photo flex min-h-[34svh] items-center py-12 text-white [--shade:linear-gradient(90deg,oklch(16%_0.035_165/0.92)_20%,oklch(16%_0.035_165/0.55)_70%,oklch(16%_0.035_165/0.3))] max-md:[--shade:oklch(16%_0.035_165/0.72)]">
      <img src={photo(image)} alt="" fetchPriority="high" />
      <div className="wrap relative">
        <h1 className="text-5xl font-extrabold leading-tight md:text-7xl"><Words text={title} /></h1>
        <p className="mt-3 max-w-xl text-lg text-white/90">{text}</p>
      </div>
    </section>
  );
}

function Home() {
  const [show3D] = useState(wants3D);
  return (
    <>
      <section className="hero-photo flex min-h-[78svh] items-center py-14 text-white [--shade:linear-gradient(90deg,oklch(16%_0.035_165/0.92)_20%,oklch(16%_0.035_165/0.6)_60%,oklch(16%_0.035_165/0.25))]">
        <img src={photo("hero")} alt="" fetchPriority="high" />
        {show3D && <Suspense fallback={null}><Hero3D /></Suspense>}
        <div className="wrap relative">
          <p className="font-bold uppercase tracking-widest text-gold">{PLACE.tagline}</p>
          <h1 className="mt-4 max-w-3xl text-5xl font-extrabold leading-[1.05] text-balance md:text-7xl 2xl:text-8xl">
            <Words text="Where family moments are served" />
          </h1>
          <p className="mt-5 max-w-xl text-lg text-white/90">{PLACE.hoursText}. Book a table for the evening, or send your order on WhatsApp.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a className="btn btn-light" href={href("contact/#table")}>Book a table</a>
            <a className="btn btn-ghost" href={href("menu/")}>See the menu</a>
          </div>
          {/* Phones get no 3D bowl, so a flat serving cover sits here. */}
          <Cloche className="hero-cloche md:hidden" />
        </div>
      </section>

      <div className="py-4"><PhotoStrip names={["s1", "s2", "s4", "s6", "s7", "s9", "s3", "s8"]} /></div>

      <section className="wrap py-14">
        <h2 className="title" data-reveal>Moments at our table</h2>
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {[["s5", "Birthdays", "A cake, candles and everyone singing.", "A birthday cake with candles on a table"],
            ["s4", "Family dinners", "Many dishes in the middle, many hands reaching.", "A family table full of shared dishes, seen from above"],
            ["s6", "Special evenings", "A long table by candlelight for the days that matter.", "A long dinner table lit by candles"]].map(([img, head, text, alt]) => (
            <figure key={head} data-reveal data-tilt className="moment">
              <Pic name={img} alt={alt} className="zoom aspect-[4/3]" />
              <figcaption>
                <h3 className="font-display text-2xl font-semibold">{head}</h3>
                <p className="mt-1 text-white/85">{text}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="wrap py-14">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h2 className="title" data-reveal>Our signatures</h2>
          <a className="btn btn-outline" href={href("menu/")}>Full menu</a>
        </div>
        <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {picks.map((i, n) => (
            <li key={i.name} data-reveal data-tilt className="overflow-hidden rounded-3xl border border-line bg-white shadow-sm">
              <Pic name={`p${n + 1}`} alt={i.name} className="aspect-[4/3]" />
              <div className="flex items-center gap-3 p-4">
                <Mark veg={i.veg} />
                <span className="min-w-0 flex-1 font-semibold">{i.name}
                  <span className="block text-sm font-normal text-muted">Rs {i.price}</span>
                </span>
                <a className="btn btn-outline" href={href("menu/")} aria-label={`Order ${i.name}`}>Order</a>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <Stats items={STATS} />
      <MealPicker />
      <Marquee words={WORDS} />

      <Steps title="How ordering works" steps={[
        ["Pick your dishes", "Press Add next to anything on the menu. The total updates as you go."],
        ["Send on WhatsApp", "One button opens WhatsApp with your order already written out."],
        ["We confirm", "The restaurant replies with the pickup or delivery time."],
      ]} />

      <Band image="band" title="Tonight, sit down together">
        <a className="btn btn-light" href={href("menu/")}>Order now</a>
        <a className="btn btn-ghost" href={href("contact/")}><MapPin size={18} aria-hidden />Find us</a>
      </Band>
    </>
  );
}

function Menu({ cart, change, lines, total }: { cart: Record<string, number>; change: (n: string, d: number) => void; lines: Line[]; total: number }) {
  const [vegOnly, setVegOnly] = useState(false);
  return (
    <>
      <PageHead title="Our menu" text="Veg and non-veg, made fresh every day. Add dishes and send the order on WhatsApp." image="s3" />
      <section className="wrap grid items-start gap-10 py-14 lg:grid-cols-[3fr_2fr]">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="title" data-reveal>Pick your dishes</h2>
            <label className="flex min-h-11 cursor-pointer items-center gap-2 font-semibold">
              <input type="checkbox" className="size-5 accent-leaf" checked={vegOnly} onChange={(e) => setVegOnly(e.target.checked)} />
              Veg only
            </label>
          </div>
          <nav aria-label="Menu sections" className="chips mt-4">
            {PLACE.menu.map((g, n) => <a key={g.section} className="chip" href={`#s${n + 1}`}>{g.section}</a>)}
          </nav>
          {PLACE.menu.map((group, n) => (
            <div key={group.section} id={`s${n + 1}`} className="mt-8 scroll-mt-28" data-reveal>
              <Pic name={`p${n + 1}`} alt="" className="zoom mb-4 aspect-[21/7] rounded-3xl" />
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
          <button className="btn btn-main" type="submit" disabled={!lines.length}><MessageCircle size={18} aria-hidden />Send order on WhatsApp</button>
          <p className="text-sm text-muted">The restaurant confirms on WhatsApp. This website takes no payment and stores nothing.</p>
        </form>
      </section>
    </>
  );
}

function About() {
  return (
    <>
      <PageHead title="About us" text="A table for your family in Bokaro Steel City." image="s5" />
      <section className="wrap grid items-center gap-10 py-14 lg:grid-cols-2">
        <div data-reveal>
          <h2 className="title">Time together, well served</h2>
          <p className="mt-4 text-lg text-muted">The Family Table is a place to slow down together. Simple recipes, fresh masala ground every morning and food that arrives hot. Come for a birthday, an anniversary or an ordinary evening that deserves more time. Book a table, or send an order for pickup.</p>
        </div>
        <Pic name="s1" alt="" className="aspect-[4/3] rounded-3xl" />
      </section>

      <section className="bg-gold/40 py-14">
        <dl className="wrap grid gap-6 sm:grid-cols-3">
          {[["Fresh daily", "Masala ground every morning, vegetables bought the same day."], ["Veg and non-veg", "Separate cooking, clear marks on every dish."], ["Family friendly", "Seating for groups and birthdays. Tell us when you book."]].map(([t, d]) => (
            <div key={t} data-reveal data-tilt className="rounded-2xl bg-white p-6 shadow-sm">
              <dt className="text-2xl font-extrabold">{t}</dt>
              <dd className="mt-1 text-lg">{d}</dd>
            </div>
          ))}
        </dl>
      </section>

      <Faq items={[
        ["Do you take online payment?", "No. This website takes no payment. Pay at the restaurant or on delivery."],
        ["Are the prices up to date?", "Prices are listed on the menu page. Ask on WhatsApp if something changed."],
        ["Can I book for a big group?", "Yes. Put the number of people in the form and add details on WhatsApp."],
        ["Are there veg options?", "Yes. Tick Veg only above the menu to hide everything else."],
      ]} />
      <Band image="band" title="Come and eat with us">
        <a className="btn btn-light" href={href("contact/#table")}>Book a table</a>
        <a className="btn btn-ghost" href={href("menu/")}>See the menu</a>
      </Band>
    </>
  );
}

function Contact({ today }: { today: string }) {
  return (
    <>
      <PageHead title="Contact" text="Book a table, ask a question or find the restaurant." image="s2" />
      <section id="table" className="bg-gold py-14">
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
          <button className="btn btn-main" type="submit">Request table</button>
        </form>
      </section>

      <ContactCards />
    </>
  );
}

export default function App(): ReactNode {
  useFx();
  useFlair();
  const [cart, setCart] = useState<Record<string, number>>(startCart);
  const lines = cartLines(PLACE.menu, cart) as Line[];
  const total = cartTotal(lines);
  const count = lines.reduce((n, l) => n + l.qty, 0);
  const today = new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" });
  const change = (name: string, delta: number) => setCart((c) => changeQty(c, name, delta));

  return (
    <>
      <Header count={count} />
      <main>
        {page === "home" && <Home />}
        {page === "main" && <Menu cart={cart} change={change} lines={lines} total={total} />}
        {page === "about" && <About />}
        {page === "gallery" && (<>
                    <PageHead title="Gallery" text="A look around." image="s6" />
                    <Gallery names={["hero","band","p1","p2","p3","p4","s1","s2","s3","s4","s5","s6","s7","s8","s9"]} />
        </>)}
        {page === "contact" && <Contact today={today} />}
      </main>
      <Footer count={count} total={total} />
    </>
  );
}
