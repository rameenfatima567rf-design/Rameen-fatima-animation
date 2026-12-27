import { useEffect, useRef, useState } from "react";
import "./App.css";
import { brand, money, looks, colors } from "./config.js";

// Photos Unsplash se hain; apni photo ke liye img ka link badal dein

const wa = (text) => `https://wa.me/${brand.whatsapp}?text=${encodeURIComponent(text)}`;

// Mouse ke peeche roshni
const glow = (e) => {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
};

const themes = ["emerald", "midnight", "ivory"];

// img samne ki photo hai, img2 ghoomne ke baad wali
function Art({ look }) {
  return (
    <div className="art">
      <div className="spin">
        <img src={look.img} alt={look.name} draggable="false" />
        <img className="back" src={look.img2} alt="" draggable="false" />
      </div>
    </div>
  );
}

const tilt = (e) => {
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width;
  const y = (e.clientY - r.top) / r.height;
  el.style.transform = `rotateY(${(x - 0.5) * 20}deg) rotateX(${(0.5 - y) * 20}deg)`;
  el.style.setProperty("--x", `${x * 100}%`);
  el.style.setProperty("--y", `${y * 100}%`);
};
const reset = (e) => (e.currentTarget.style.transform = "");

// Har color ki photo; apni photo ke liye link badal dein

function Atelier() {
  const [color, setColor] = useState("Emerald");
  const [size, setSize] = useState("M");

  const group = (label, list, value, set) => (
    <div className="pick" role="group" aria-label={label}>
      <b>{label}</b>
      {list.map((x) => (
        <button key={x} aria-pressed={value === x} onClick={() => set(x)}>{x}</button>
      ))}
    </div>
  );

  return (
    <section className="atelier" onPointerMove={glow}>
      <h2>Design your own look</h2>
      <p>Pick a colour and size, then send it to us.</p>
      <div className="studio">
        <div className="showcase">
          {Array.from({ length: 14 }, (_, i) => (
            <em key={i} style={{ left: `${(i * 37) % 100}%`, animationDelay: `${-i * 0.7}s` }} />
          ))}
          {/* key badalne par dress dobara ghoom kar aati hai */}
          <div className="dress" key={color}>
            <img src={colors[color]} alt={`${color} dress`} />
          </div>
          <div className="podium" />
        </div>
        <div className="options">
          {group("Colour", Object.keys(colors), color, setColor)}
          {group("Size", ["S", "M", "L", "XL"], size, setSize)}
          <a className="wa" target="_blank" rel="noreferrer"
            href={wa(`I would like a custom ${color} dress in size ${size}`)}>
            Send on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}

// Brand ke naam se monogram (Rameen Fatima = RF)
const Mono = () => (
  <span className="mono" aria-hidden="true">
    {brand.name.split(" ").map((w) => w[0]).join("")}
  </span>
);

// JavaScript se chalne wala 3D lookbook
function Lookbook() {
  const [now, setNow] = useState(0);
  const [stop, setStop] = useState(false);
  const count = looks.length;

  useEffect(() => {
    if (stop || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setNow((n) => (n + 1) % count), 2800);
    return () => clearInterval(id);
  }, [stop, count]);

  return (
    <section className="lookbook" onMouseEnter={() => setStop(true)} onMouseLeave={() => setStop(false)}>
      <h2>{brand.name} lookbook</h2>
      <div className="flow">
        {looks.map((l, i) => {
          let d = (i - now + count) % count;
          if (d > count / 2) d -= count; // beech se doori
          return (
            <button key={l.name} className="slide" aria-label={l.name} onClick={() => setNow(i)}
              style={{
                transform: `translateX(${d * 55}%) translateZ(${-Math.abs(d) * 180}px) rotateY(${-d * 35}deg)`,
                zIndex: 10 - Math.abs(d),
                opacity: Math.abs(d) > 2 ? 0 : 1,
              }}>
              <img src={l.img} alt="" />
            </button>
          );
        })}
      </div>
      <p className="price" aria-live="polite">{looks[now].name}, {money(looks[now].price)}</p>
    </section>
  );
}

export default function App() {
  const [angle, setAngle] = useState(0);
  const [hover, setHover] = useState(false);
  const [filter, setFilter] = useState("All");
  const [view, setView] = useState(null);
  const [bag, setBag] = useState([]);
  const [open, setOpen] = useState(false);
  const drag = useRef(null);
  // Mouse ke peeche sunehre sitare
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let last = 0;
    const sparkle = (e) => {
      if (e.timeStamp - last < 40) return;
      last = e.timeStamp;
      const s = document.createElement("span");
      s.className = "spark";
      s.textContent = "✦";
      s.style.left = `${e.clientX}px`;
      s.style.top = `${e.clientY}px`;
      s.style.setProperty("--dx", `${Math.random() * 60 - 30}px`);
      s.onanimationend = () => s.remove();
      document.body.appendChild(s);
    };
    window.addEventListener("pointermove", sparkle);
    return () => window.removeEventListener("pointermove", sparkle);
  }, []);

  const [theme, setTheme] = useState("emerald");

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  // Ring aahista aahista chalta rehta hai
  useEffect(() => {
    if (hover || view || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setAngle((a) => a - 0.3), 30);
    return () => clearInterval(id);
  }, [hover, view]);

  const move = (e) => {
    if (drag.current === null) return;
    const dx = e.clientX - drag.current;
    drag.current = e.clientX;
    setAngle((a) => a + dx * 0.4);
  };
  const end = () => (drag.current = null);
  const add = (look) => {
    setBag((b) => [...b, look]);
    setView(null);
    setOpen(true);
  };
  const shown = looks.filter((l) => filter === "All" || l.type === filter);
  const total = bag.reduce((s, l) => s + l.price, 0);

  return (
    <>
      <div className="intro" aria-hidden="true">
        <b><Mono />{brand.name}</b>
      </div>
      <header className="nav">
        <a className="logo" href="#top"><Mono />{brand.name}</a>
        <nav>
          <a href="#collection">Collection</a>
          {themes.map((t) => (
            <button key={t} className={`dot ${t}`} aria-label={`${t} theme`}
              aria-pressed={theme === t} onClick={() => setTheme(t)} />
          ))}
          <a className="wa" href={wa("Assalam o alaikum, mujhe aap ki collection ke bare mein poochna hai")}
            target="_blank" rel="noreferrer">WhatsApp +{brand.whatsapp}</a>
          <button onClick={() => setOpen(true)}>Bag ({bag.length})</button>
        </nav>
      </header>

      <main id="top">
        <section className="hero">
          <div className="bg silk" aria-hidden="true">
            <i /><i /><i />
          </div>
          <h1>{brand.tagline}</h1>
          <p>Drag to turn the runway</p>
          <div
            className="stage"
            onPointerEnter={() => setHover(true)}
            onPointerLeave={() => { setHover(false); end(); }}
            onPointerDown={(e) => (drag.current = e.clientX)}
            onPointerMove={move}
            onPointerUp={() => { end(); setHover(false); }}
            onPointerCancel={() => { end(); setHover(false); }}
          >
            <div className="ring" style={{ "--turn": `${angle}deg` }}>
              {looks.map((l, i) => (
                <div className="panel" key={l.name} style={{ "--i": i }}>
                  <Art look={l} />
                  <span>{l.city}</span>
                </div>
              ))}
            </div>
            <div className="floor" />
          </div>
        </section>

        <div className="marquee" aria-hidden="true">
          <div>{"Paris  ✦  Milan  ✦  New York  ✦  Lahore  ✦  Tokyo  ✦  London  ✦  ".repeat(4)}</div>
        </div>

        <Lookbook />

        <section className="banner" style={{ backgroundImage: `url(${looks[3].img})` }}>
          <h2>Elegance, made personal</h2>
          <a href="#collection">Explore the collection</a>
        </section>

        <section id="collection" className="collection">
          <h2>The collection</h2>
          <div className="filters">
            {["All", "Evening", "Summer"].map((f) => (
              <button key={f} aria-pressed={filter === f} onClick={() => setFilter(f)}>{f}</button>
            ))}
          </div>
          <div className="grid">
            {shown.map((l) => (
              <article className="card" key={l.name} onMouseMove={tilt} onMouseLeave={reset}>
                <Art look={l} />
                <h3>{l.name}</h3>
                <p>{l.city}, {money(l.price)}</p>
                <button onClick={() => setView(l)}>Quick view</button>
              </article>
            ))}
          </div>
        </section>

        <Atelier />
      </main>

      <a className="float" aria-label="WhatsApp" href={wa("Hello")} target="_blank" rel="noreferrer">✆</a>

      <footer className="foot">
        <div className="cols">
          <div>
            <Mono />
            <h3>{brand.name}</h3>
            <p>{brand.tagline}</p>
          </div>
          <div>
            <h3>Explore</h3>
            <a href="#top">Runway</a>
            <a href="#collection">Collection</a>
          </div>
          <div>
            <h3>Contact</h3>
            <a href={wa("Hello")} target="_blank" rel="noreferrer">WhatsApp +{brand.whatsapp}</a>
          </div>
        </div>
        <p>© {new Date().getFullYear()} {brand.name}</p>
      </footer>

      {view && (
        <div className="overlay" onClick={() => setView(null)}>
          <div className="modal" role="dialog" aria-label={view.name} onClick={(e) => e.stopPropagation()}>
            <Art look={view} />
            <div>
              <h2>{view.name}</h2>
              <p>Made in small numbers in {view.city}.</p>
              <p className="price">{money(view.price)}</p>
              <button onClick={() => add(view)}>Add to bag</button>
              <button onClick={() => setView(null)}>Close</button>
            </div>
          </div>
        </div>
      )}

      <aside className={open ? "drawer open" : "drawer"}>
        <h3>Your bag</h3>
        {bag.length === 0 && <p>Your bag is empty. Pick a look from the collection.</p>}
        {bag.map((l, i) => (
          <div className="row" key={i}>
            <span>{l.name}, {money(l.price)}</span>
            <button onClick={() => setBag(bag.filter((_, n) => n !== i))}>Remove</button>
          </div>
        ))}
        <p className="price">Total {money(total)}</p>
        {bag.length > 0 && (
          <a className="wa order" target="_blank" rel="noreferrer"
            href={wa(`Order:\n${bag.map((l) => `${l.name} - ${money(l.price)}`).join("\n")}\nTotal: ${money(total)}`)}>
            Order on WhatsApp
          </a>
        )}
        <button onClick={() => setOpen(false)}>Close bag</button>
      </aside>
    </>
  );
}