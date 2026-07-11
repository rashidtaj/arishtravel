import React, { useState, useRef, useEffect } from "react";
import {
  Plane,
  FileCheck2,
  Car,
  Landmark,
  Phone,
  Send,
  Sparkles,
  ArrowUpRight,
  ShieldCheck,
  Clock3,
  Users,
  Star,
  ChevronRight,
  MessageCircle,
} from "lucide-react";

/* ---------------------------------------------------------
   ARISH TRAVELS — landing page
   Palette:  Navy #0A1F44 / Blue #1D5FD1 / Sky #4FA3FF
             Ice #F3F7FC / White #FFFFFF / Brass #C9A227 (rare)
   Display:  Space Grotesk   Body: Inter   Data: IBM Plex Mono
--------------------------------------------------------- */

const FONT_IMPORT = `
@import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600;700&family=IBM+Plex+Mono:wght@500;600&display=swap');
`;

const COLORS = {
  navy: "#0A1F44",
  navy2: "#0F2A57",
  blue: "#1D5FD1",
  sky: "#4FA3FF",
  ice: "#F3F7FC",
  brass: "#C9A227",
  slate: "#5C6B85",
};

/* ---------- Departure board (signature element) ---------- */
const ROUTES = [
  { from: "KHI", to: "JED", label: "Umrah Package", eta: "3h 05m", status: "SEATS OPEN", tag: "umrah" },
  { from: "LHE", to: "DXB", label: "Air Ticket", eta: "3h 20m", status: "CONFIRMED", tag: "air" },
  { from: "ISB", to: "MED", label: "Umrah Package", eta: "4h 10m", status: "SEATS OPEN", tag: "umrah" },
  { from: "KHI", to: "LHR", label: "Air Ticket", eta: "9h 45m", status: "3 LEFT", tag: "air" },
  { from: "LHE", to: "JED", label: "Visa + Ticket", eta: "3h 35m", status: "PROCESSING", tag: "visa" },
  { from: "ISB", to: "AUH", label: "Air Ticket", eta: "3h 15m", status: "CONFIRMED", tag: "air" },
];

function FlipChar({ ch }) {
  return (
    <span
      style={{
        display: "inline-block",
        width: "0.66em",
        textAlign: "center",
        fontFamily: "'IBM Plex Mono', monospace",
      }}
    >
      {ch}
    </span>
  );
}

function DepartureBoard() {
  return (
    <div
      className="rounded-2xl overflow-hidden border"
      style={{ borderColor: "rgba(255,255,255,0.12)", background: COLORS.navy }}
    >
      <div
        className="flex items-center justify-between px-5 py-3 border-b"
        style={{ borderColor: "rgba(255,255,255,0.1)" }}
      >
        <div className="flex items-center gap-2">
          <span
            className="h-2 w-2 rounded-full"
            style={{ background: COLORS.sky }}
          />
          <span
            className="text-xs tracking-widest uppercase"
            style={{ color: "rgba(255,255,255,0.6)", fontFamily: "'IBM Plex Mono', monospace" }}
          >
            Live Departures
          </span>
        </div>
        <span
          className="text-xs"
          style={{ color: "rgba(255,255,255,0.4)", fontFamily: "'IBM Plex Mono', monospace" }}
        >
          ARISH-01
        </span>
      </div>
      <div className="divide-y" style={{ borderColor: "rgba(255,255,255,0.08)" }}>
        {ROUTES.map((r, i) => (
          <div
            key={i}
            className="flex items-center justify-between px-5 py-3 text-sm"
            style={{ color: "white" }}
          >
            <div className="flex items-center gap-3">
              <span
                className="font-semibold tracking-wider"
                style={{ fontFamily: "'IBM Plex Mono', monospace", color: COLORS.sky }}
              >
                {r.from.split("").map((c, idx) => <FlipChar key={idx} ch={c} />)}
              </span>
              <ChevronRight size={14} style={{ color: "rgba(255,255,255,0.35)" }} />
              <span
                className="font-semibold tracking-wider"
                style={{ fontFamily: "'IBM Plex Mono', monospace" }}
              >
                {r.to.split("").map((c, idx) => <FlipChar key={idx} ch={c} />)}
              </span>
            </div>
            <span className="hidden sm:block text-xs" style={{ color: "rgba(255,255,255,0.55)" }}>
              {r.label}
            </span>
            <span className="hidden md:block text-xs" style={{ color: "rgba(255,255,255,0.4)", fontFamily: "'IBM Plex Mono', monospace" }}>
              {r.eta}
            </span>
            <span
              className="text-xs font-semibold px-2 py-1 rounded"
              style={{
                fontFamily: "'IBM Plex Mono', monospace",
                color: r.status === "SEATS OPEN" || r.status === "CONFIRMED" ? "#7CD992" : COLORS.brass,
                background: "rgba(255,255,255,0.06)",
              }}
            >
              {r.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------------------- AI Assistant ---------------------- */
function AIAssistant() {
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text:
        "Assalam-o-Alaikum! I'm the Arish Travels AI assistant. Ask me about air tickets, Umrah packages, visas, or airport transport — I can help you plan.",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading]);

  const send = async () => {
    const text = input.trim();
    if (!text || loading) return;
    const nextMessages = [...messages, { role: "user", text }];
    setMessages(nextMessages);
    setInput("");
    setLoading(true);

    try {
      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-6",
          max_tokens: 1000,
          system:
            "You are the friendly AI travel assistant for Arish Travels, a travel agency offering: air tickets, Umrah packages, visa services, and airport/ground transportation. Answer briefly (2-5 sentences), helpfully, and always end by inviting the user to share travel dates or contact the team for a personalized quote. You do not have live pricing or availability, so never invent exact prices — speak in general terms and offer to connect them with a travel consultant for exact quotes.",
          messages: nextMessages.map((m) => ({
            role: m.role === "assistant" ? "assistant" : "user",
            content: m.text,
          })),
        }),
      });
      const data = await response.json();
      const reply =
        data?.content?.map((b) => (b.type === "text" ? b.text : "")).join("\n").trim() ||
        "Sorry, I couldn't process that just now. Please try again or contact our team directly.";
      setMessages((cur) => [...cur, { role: "assistant", text: reply }]);
    } catch (e) {
      setMessages((cur) => [
        ...cur,
        {
          role: "assistant",
          text: "I'm having trouble connecting right now. Please reach our team on WhatsApp for immediate help.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="rounded-2xl border shadow-xl flex flex-col overflow-hidden"
      style={{ borderColor: "rgba(255,255,255,0.15)", background: "rgba(255,255,255,0.06)", backdropFilter: "blur(6px)" }}
    >
      <div className="flex items-center gap-2 px-5 py-3 border-b" style={{ borderColor: "rgba(255,255,255,0.12)" }}>
        <Sparkles size={16} style={{ color: COLORS.sky }} />
        <span className="text-sm font-semibold text-white" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
          Ask Arish AI
        </span>
        <span
          className="ml-auto text-[10px] uppercase tracking-widest px-2 py-1 rounded-full"
          style={{ color: COLORS.sky, background: "rgba(79,163,255,0.15)", fontFamily: "'IBM Plex Mono', monospace" }}
        >
          Beta
        </span>
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto px-5 py-4 space-y-3" style={{ maxHeight: "260px", minHeight: "220px" }}>
        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
            <div
              className="rounded-xl px-3.5 py-2.5 text-sm max-w-[85%] leading-relaxed"
              style={{
                background: m.role === "user" ? COLORS.blue : "rgba(255,255,255,0.1)",
                color: "white",
                fontFamily: "'Inter', sans-serif",
              }}
            >
              {m.text}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div
              className="rounded-xl px-3.5 py-2.5 text-sm"
              style={{ background: "rgba(255,255,255,0.1)", color: "rgba(255,255,255,0.6)" }}
            >
              Typing…
            </div>
          </div>
        )}
      </div>

      <div className="flex items-center gap-2 px-4 py-3 border-t" style={{ borderColor: "rgba(255,255,255,0.12)" }}>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && send()}
          placeholder="e.g. Umrah package for 4 people in Ramzan"
          className="flex-1 bg-transparent outline-none text-sm text-white placeholder:text-white/40"
          style={{ fontFamily: "'Inter', sans-serif" }}
        />
        <button
          onClick={send}
          disabled={loading}
          className="p-2 rounded-lg disabled:opacity-50"
          style={{ background: COLORS.sky }}
          aria-label="Send message"
        >
          <Send size={16} color={COLORS.navy} />
        </button>
      </div>
    </div>
  );
}

/* ---------------------- Reusable bits ---------------------- */
function ServiceCard({ icon: Icon, title, desc, tag }) {
  return (
    <div
      className="group rounded-2xl p-6 border transition-all hover:-translate-y-1"
      style={{ borderColor: "#E4EBF5", background: "white" }}
    >
      <div
        className="h-11 w-11 rounded-xl flex items-center justify-center mb-4"
        style={{ background: COLORS.ice }}
      >
        <Icon size={20} style={{ color: COLORS.blue }} />
      </div>
      <div className="flex items-center gap-2 mb-1.5">
        <h3
          className="font-semibold text-[17px]"
          style={{ color: COLORS.navy, fontFamily: "'Space Grotesk', sans-serif" }}
        >
          {title}
        </h3>
      </div>
      <p className="text-sm leading-relaxed" style={{ color: COLORS.slate, fontFamily: "'Inter', sans-serif" }}>
        {desc}
      </p>
      <div
        className="mt-4 inline-flex items-center gap-1 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity"
        style={{ color: COLORS.blue }}
      >
        Learn more <ArrowUpRight size={14} />
      </div>
    </div>
  );
}

function Stat({ value, label }) {
  return (
    <div className="text-center">
      <div
        className="text-3xl md:text-4xl font-bold"
        style={{ color: "white", fontFamily: "'Space Grotesk', sans-serif" }}
      >
        {value}
      </div>
      <div className="text-xs md:text-sm mt-1 tracking-wide" style={{ color: "rgba(255,255,255,0.6)" }}>
        {label}
      </div>
    </div>
  );
}

/* --------------------------- Page --------------------------- */
export default function ArishTravels() {
  return (
    <div style={{ fontFamily: "'Inter', sans-serif", background: COLORS.ice }}>
      <style>{FONT_IMPORT}</style>

      {/* NAV */}
      <header
        className="sticky top-0 z-30 border-b"
        style={{ background: "rgba(10,31,68,0.92)", backdropFilter: "blur(8px)", borderColor: "rgba(255,255,255,0.08)" }}
      >
        <div className="max-w-6xl mx-auto px-5 md:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div
              className="h-8 w-8 rounded-lg flex items-center justify-center"
              style={{ background: COLORS.sky }}
            >
              <Plane size={16} color={COLORS.navy} />
            </div>
            <span
              className="text-white font-semibold text-lg tracking-tight"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Arish Travels
            </span>
          </div>
          <nav className="hidden md:flex items-center gap-8 text-sm" style={{ color: "rgba(255,255,255,0.75)" }}>
            <a href="#services" className="hover:text-white transition-colors">Services</a>
            <a href="#board" className="hover:text-white transition-colors">Routes</a>
            <a href="#why" className="hover:text-white transition-colors">Why Us</a>
            <a href="#contact" className="hover:text-white transition-colors">Contact</a>
          </nav>
          <a
            href="#contact"
            className="hidden sm:inline-flex items-center gap-1.5 text-sm font-medium px-4 py-2 rounded-full"
            style={{ background: COLORS.sky, color: COLORS.navy }}
          >
            <Phone size={14} /> Get a Quote
          </a>
        </div>
      </header>

      {/* HERO */}
      <section style={{ background: `linear-gradient(180deg, ${COLORS.navy} 0%, ${COLORS.navy2} 100%)` }}>
        <div className="max-w-6xl mx-auto px-5 md:px-8 pt-16 pb-20 grid lg:grid-cols-2 gap-14 items-center">
          <div>
            <div
              className="inline-flex items-center gap-2 text-xs font-medium px-3 py-1.5 rounded-full mb-6"
              style={{ background: "rgba(79,163,255,0.12)", color: COLORS.sky, fontFamily: "'IBM Plex Mono', monospace" }}
            >
              <Sparkles size={12} /> AI-ASSISTED TRAVEL PLANNING
            </div>
            <h1
              className="text-4xl md:text-[3.1rem] leading-[1.08] font-semibold text-white"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Every journey,<br />
              <span style={{ color: COLORS.sky }}>booked in one place.</span>
            </h1>
            <p className="mt-5 text-base md:text-lg max-w-md" style={{ color: "rgba(255,255,255,0.7)" }}>
              Air tickets, Umrah packages, visa processing, and airport
              transport — handled end to end, with an AI assistant ready
              to answer your questions any time.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold"
                style={{ background: COLORS.sky, color: COLORS.navy }}
              >
                Plan My Trip <ArrowUpRight size={16} />
              </a>
              <a
                href="#services"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold border"
                style={{ borderColor: "rgba(255,255,255,0.25)", color: "white" }}
              >
                Explore Services
              </a>
            </div>

            <div className="mt-12 grid grid-cols-3 gap-6 max-w-sm">
              <Stat value="4" label="Service Lines" />
              <Stat value="24/7" label="AI Support" />
              <Stat value="100%" label="Booking Support" />
            </div>
          </div>

          <div className="space-y-5">
            <AIAssistant />
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="max-w-6xl mx-auto px-5 md:px-8 py-20">
        <div className="max-w-lg mb-12">
          <span
            className="text-xs font-semibold tracking-widest uppercase"
            style={{ color: COLORS.blue, fontFamily: "'IBM Plex Mono', monospace" }}
          >
            What we handle
          </span>
          <h2
            className="text-3xl md:text-4xl font-semibold mt-3"
            style={{ color: COLORS.navy, fontFamily: "'Space Grotesk', sans-serif" }}
          >
            Four services, one desk.
          </h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <ServiceCard
            icon={Plane}
            title="Air Tickets"
            desc="Domestic and international fares across major airlines, with fast confirmation and reissue support."
          />
          <ServiceCard
            icon={Landmark}
            title="Umrah Packages"
            desc="Flights, Ziyarat, hotels near Haram, and group departures — economy to premium tiers."
          />
          <ServiceCard
            icon={FileCheck2}
            title="Visa Services"
            desc="Documentation, appointment booking, and application tracking for major destinations."
          />
          <ServiceCard
            icon={Car}
            title="Transportation"
            desc="Airport transfers and intercity transport coordinated around your flight schedule."
          />
        </div>
      </section>

      {/* DEPARTURE BOARD */}
      <section id="board" style={{ background: COLORS.navy }} className="py-20">
        <div className="max-w-6xl mx-auto px-5 md:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <span
                className="text-xs font-semibold tracking-widest uppercase"
                style={{ color: COLORS.sky, fontFamily: "'IBM Plex Mono', monospace" }}
              >
                Popular this week
              </span>
              <h2
                className="text-3xl md:text-4xl font-semibold mt-3 text-white"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                Where our travelers are headed.
              </h2>
            </div>
            <a href="#contact" className="text-sm font-medium inline-flex items-center gap-1" style={{ color: COLORS.sky }}>
              Check availability <ArrowUpRight size={14} />
            </a>
          </div>
          <DepartureBoard />
        </div>
      </section>

      {/* WHY US */}
      <section id="why" className="max-w-6xl mx-auto px-5 md:px-8 py-20">
        <div className="grid md:grid-cols-3 gap-6">
          <div className="rounded-2xl p-7 border" style={{ borderColor: "#E4EBF5", background: "white" }}>
            <ShieldCheck size={22} style={{ color: COLORS.blue }} />
            <h3 className="mt-4 font-semibold text-lg" style={{ color: COLORS.navy, fontFamily: "'Space Grotesk', sans-serif" }}>
              Trusted documentation
            </h3>
            <p className="mt-2 text-sm" style={{ color: COLORS.slate }}>
              Every ticket, visa, and Umrah booking is verified before confirmation — no surprises at the airport.
            </p>
          </div>
          <div className="rounded-2xl p-7 border" style={{ borderColor: "#E4EBF5", background: "white" }}>
            <Clock3 size={22} style={{ color: COLORS.blue }} />
            <h3 className="mt-4 font-semibold text-lg" style={{ color: COLORS.navy, fontFamily: "'Space Grotesk', sans-serif" }}>
              Fast turnaround
            </h3>
            <p className="mt-2 text-sm" style={{ color: COLORS.slate }}>
              Most ticket and visa queries answered within hours, with our AI assistant available around the clock.
            </p>
          </div>
          <div className="rounded-2xl p-7 border" style={{ borderColor: "#E4EBF5", background: "white" }}>
            <Users size={22} style={{ color: COLORS.blue }} />
            <h3 className="mt-4 font-semibold text-lg" style={{ color: COLORS.navy, fontFamily: "'Space Grotesk', sans-serif" }}>
              Family & group care
            </h3>
            <p className="mt-2 text-sm" style={{ color: COLORS.slate }}>
              Group Umrah departures and family travel coordinated together, seat by seat.
            </p>
          </div>
        </div>
      </section>

      {/* CONTACT / CTA */}
      <section id="contact" style={{ background: COLORS.ice }} className="pb-20">
        <div className="max-w-6xl mx-auto px-5 md:px-8">
          <div
            className="rounded-3xl p-10 md:p-14 grid md:grid-cols-2 gap-10 items-center"
            style={{ background: `linear-gradient(135deg, ${COLORS.blue}, ${COLORS.navy})` }}
          >
            <div>
              <h2
                className="text-3xl md:text-4xl font-semibold text-white"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                Ready to plan your trip?
              </h2>
              <p className="mt-3" style={{ color: "rgba(255,255,255,0.75)" }}>
                Message us directly, or ask Arish AI above for a quick answer any time of day.
              </p>
            </div>
            <div className="flex flex-col gap-3">
              <a
                href="tel:+920000000000"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full font-semibold text-sm"
                style={{ background: "white", color: COLORS.navy }}
              >
                <Phone size={16} /> Call our desk
              </a>
              <a
                href="https://wa.me/920000000000"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full font-semibold text-sm border"
                style={{ borderColor: "rgba(255,255,255,0.4)", color: "white" }}
              >
                <MessageCircle size={16} /> WhatsApp us
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ background: COLORS.navy }} className="border-t" >
        <div className="max-w-6xl mx-auto px-5 md:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-3">
          <span className="text-sm" style={{ color: "rgba(255,255,255,0.5)" }}>
            © {new Date().getFullYear()} Arish Travels. All rights reserved.
          </span>
          <div className="flex items-center gap-1 text-xs" style={{ color: "rgba(255,255,255,0.4)" }}>
            <Star size={12} style={{ color: COLORS.brass }} />
            Air Tickets · Umrah · Visa · Transport
          </div>
        </div>
      </footer>
    </div>
  );
}
