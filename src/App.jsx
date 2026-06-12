import { useState, useRef, useEffect, useCallback } from "react";
import "./App.css";

// ── Images ──────────────────────────────────────────────────────────────────
import img1 from "./assets/IMG_20241127_183346_663-EFFECTS.jpg";
import img2 from "./assets/IMG_20241117_143205_573.jpg";
import img3 from "./assets/IMG_20240904_154122_496.jpg";
import img4 from "./assets/MVIMG_20251207_205234.jpg";
import img5 from "./assets/IMG_20251217_172558.jpg";
import img6 from "./assets/IMG_20251222_103847.jpg";
import img7 from "./assets/IMG_20260125_214545.jpg";
import img8 from "./assets/IMG_20260305_213327.jpg";
import img9 from "./assets/IMG_20260305_234445.jpg";
import img10 from "./assets/Snapchat-182631195.jpg";
import img11 from "./assets/IMG_20260509_161141.jpg";
import img12 from "./assets/IMG_20260612_090203.jpg";
import song from "./assets/song.mp3";

const photos = [
  { src: img9, caption: "Us & our matching glasses 🥰" },
  { src: img11, caption: "Golden hour with you 🌟" },
  { src: img12, caption: "Beach day chaos 🏖️" },
  { src: img10, caption: "Reception night 💚" },
  { src: img1, caption: "A memory I'll never forget 💕" },
  { src: img2, caption: "You make every place magical ✨" },
  { src: img3, caption: "My favourite chaos 🌸" },
  { src: img4, caption: "Smiles that light up my world 💫" },
  { src: img5, caption: "Every moment with you is a gift 🎁" },
  { src: img6, caption: "You're my person 🦋" },
  { src: img7, caption: "Forever and always 💖" },
  { src: img8, caption: "My whole heart 🌹" },
];

// ── Floating Decorations ─────────────────────────────────────────────────────
const floaters = [
  "🌹",
  "💖",
  "✨",
  "🌸",
  "💫",
  "🦋",
  "💕",
  "🌺",
  "⭐",
  "🌹",
  "💖",
  "✨",
  "🌸",
  "💫",
  "🦋",
  "💕",
  "🌺",
  "⭐",
];

function Floaters() {
  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        pointerEvents: "none",
        overflow: "hidden",
        zIndex: 0,
      }}
    >
      {floaters.map((e, i) => (
        <span
          key={i}
          style={{
            position: "absolute",
            left: `${(i * 5.5) % 100}%`,
            top: `${(i * 7.3) % 100}%`,
            fontSize: `${14 + (i % 4) * 4}px`,
            opacity: 0.18,
            animation: `floatUp ${6 + (i % 5)}s ease-in-out infinite`,
            animationDelay: `${i * 0.4}s`,
          }}
        >
          {e}
        </span>
      ))}
    </div>
  );
}

// ── Music Player ─────────────────────────────────────────────────────────────
function MusicPlayer() {
  const audioRef = useRef(null);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    const a = audioRef.current;
    if (a) {
      a.loop = true;
      a.volume = 0.7;
    }
  }, []);

  const toggle = () => {
    const a = audioRef.current;
    if (!a) return;
    if (muted) {
      a.play().catch(() => {});
      a.muted = false;
      setMuted(false);
    } else {
      a.muted = true;
      setMuted(true);
    }
  };

  return (
    <>
      <audio ref={audioRef} src={song} />
      <button
        onClick={toggle}
        style={{
          position: "fixed",
          top: 14,
          right: 14,
          zIndex: 1000,
          background: "rgba(255,255,255,0.15)",
          backdropFilter: "blur(8px)",
          border: "1px solid rgba(255,255,255,0.25)",
          borderRadius: "50%",
          width: 44,
          height: 44,
          color: "#fff",
          fontSize: 20,
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: "0 2px 12px rgba(0,0,0,0.25)",
        }}
      >
        {muted ? "🎵" : "🔇"}
      </button>
    </>
  );
}

// ── Pages ────────────────────────────────────────────────────────────────────

// 1. Landing Page
function LandingPage({ onEnter }) {
  const [step, setStep] = useState(0);
  const steps = [
    {
      emoji: "🎁",
      text: "Psst... something special is waiting for you...",
      btn: "What is it??",
    },
    {
      emoji: "🤫",
      text: "It's a secret... but it's for someone very special 👀",
      btn: "Who?? Tell me!",
    },
    {
      emoji: "💭",
      text: "Hmm... someone whose smile could stop traffic...",
      btn: "That's not me 😅",
    },
    {
      emoji: "🌹",
      text: "Someone whose chaos is my favourite kind of peace...",
      btn: "Okay now I'm curious 👀",
    },
    {
      emoji: "🎉",
      text: "It's YOU, Kajel! Happy Birthday, my girl! 🎂💖",
      btn: "Open my surprise! 🎀",
    },
  ];
  const s = steps[step];
  return (
    <div style={pageStyle("#1a0a0a", "#2d0a1a")}>
      <Floaters />
      <div
        style={{
          position: "relative",
          zIndex: 1,
          textAlign: "center",
          padding: "40px 24px",
          maxWidth: 480,
          margin: "0 auto",
        }}
      >
        <div
          style={{
            fontSize: 80,
            marginBottom: 24,
            animation: "heartbeat 1.2s ease-in-out infinite",
          }}
        >
          {s.emoji}
        </div>
        <p
          style={{
            fontSize: 22,
            color: "#f9c6d0",
            fontFamily: "Georgia, serif",
            lineHeight: 1.6,
            marginBottom: 36,
            minHeight: 80,
          }}
        >
          {s.text}
        </p>
        {step < steps.length - 1 ? (
          <button onClick={() => setStep(step + 1)} style={btnStyle("#e91e8c")}>
            {s.btn} →
          </button>
        ) : (
          <button onClick={onEnter} style={btnStyle("#e91e8c")}>
            {s.btn} 🎀
          </button>
        )}
      </div>
    </div>
  );
}

// 2. Hero Page
function HeroPage({ onNext }) {
  const lines = [
    "You are my favourite notification 📱",
    "Whose chaos is my favourite kind of peace 🌸",
    "The reason I smile for no reason 😊",
    "My person. My girl. My everything 💖",
  ];
  const [lineIdx, setLineIdx] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [charIdx, setCharIdx] = useState(0);

  useEffect(() => {
    if (charIdx < lines[lineIdx].length) {
      const t = setTimeout(
        () => setDisplayed((d) => d + lines[lineIdx][charIdx]),
        60,
      );
      return () => clearTimeout(t);
    } else {
      const t = setTimeout(() => {
        setLineIdx((i) => (i + 1) % lines.length);
        setDisplayed("");
        setCharIdx(0);
      }, 2000);
      return () => clearTimeout(t);
    }
  }, [charIdx, lineIdx]);

  useEffect(() => {
    if (displayed.length === charIdx + 1 || displayed === "") {
      setCharIdx(displayed.length);
    }
  }, [displayed]);

  // fix typewriter
  useEffect(() => {
    const t = setTimeout(() => setCharIdx((c) => c + 1), 60);
    return () => clearTimeout(t);
  }, [charIdx, lineIdx]);

  return (
    <div style={pageStyle("#1a0a0a", "#2d0a1a")}>
      <Floaters />
      <div
        style={{
          position: "relative",
          zIndex: 1,
          textAlign: "center",
          padding: "40px 24px",
          maxWidth: 480,
          margin: "0 auto",
        }}
      >
        <div
          style={{
            fontSize: 64,
            animation: "heartbeat 1.2s ease-in-out infinite",
            marginBottom: 8,
          }}
        >
          🌹
        </div>
        <h1
          style={{
            fontSize: "clamp(2rem,8vw,3.5rem)",
            fontFamily: "Georgia, serif",
            background: "linear-gradient(135deg,#f9c6d0,#e91e8c,#ffd700)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            marginBottom: 8,
          }}
        >
          Happy Birthday
        </h1>
        <h2
          style={{
            fontSize: "clamp(1.8rem,7vw,3rem)",
            color: "#ffd700",
            fontFamily: "Georgia, serif",
            marginBottom: 24,
          }}
        >
          Kajel 💖
        </h2>
        <div
          style={{
            minHeight: 60,
            fontSize: 18,
            color: "#f9c6d0",
            fontFamily: "Georgia, serif",
            fontStyle: "italic",
            marginBottom: 36,
            lineHeight: 1.6,
          }}
        >
          "{displayed}
          <span style={{ animation: "blink 1s step-end infinite" }}>|</span>"
        </div>
        <button onClick={onNext} style={btnStyle("#e91e8c")}>
          Explore 💕
        </button>
      </div>
    </div>
  );
}

// 3. Memory Wall
function MemoryPage({ onNext }) {
  const [lightbox, setLightbox] = useState(null);
  return (
    <div style={pageStyle("#0d0d1a", "#1a0a2e")}>
      <Floaters />
      <div
        style={{
          position: "relative",
          zIndex: 1,
          padding: "24px 16px",
          maxWidth: 600,
          margin: "0 auto",
        }}
      >
        <h2 style={headingStyle}>Our Memories 📸</h2>
        <p
          style={{
            color: "#c9a0dc",
            textAlign: "center",
            marginBottom: 20,
            fontStyle: "italic",
          }}
        >
          Every photo is a chapter of our story 💕
        </p>
        <div
          style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}
        >
          {photos.map((p, i) => (
            <div
              key={i}
              onClick={() => setLightbox(p)}
              style={{
                borderRadius: 12,
                overflow: "hidden",
                cursor: "pointer",
                boxShadow: "0 4px 16px rgba(233,30,140,0.3)",
                transition: "transform 0.2s",
              }}
            >
              <img
                src={p.src}
                alt={p.caption}
                style={{
                  width: "100%",
                  aspectRatio: "1",
                  objectFit: "cover",
                  display: "block",
                }}
              />
              <div
                style={{
                  background: "rgba(0,0,0,0.6)",
                  padding: "6px 8px",
                  fontSize: 11,
                  color: "#f9c6d0",
                  textAlign: "center",
                }}
              >
                {p.caption}
              </div>
            </div>
          ))}
        </div>
        <div style={{ textAlign: "center", marginTop: 24 }}>
          <button onClick={onNext} style={btnStyle("#e91e8c")}>
            Next 💖
          </button>
        </div>
      </div>
      {lightbox && (
        <div
          onClick={() => setLightbox(null)}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.9)",
            zIndex: 2000,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: 16,
          }}
        >
          <img
            src={lightbox.src}
            alt=""
            style={{
              maxWidth: "100%",
              maxHeight: "80vh",
              borderRadius: 12,
              objectFit: "contain",
            }}
          />
          <p style={{ color: "#f9c6d0", marginTop: 12, fontStyle: "italic" }}>
            {lightbox.caption}
          </p>
          <button
            style={{
              marginTop: 12,
              background: "rgba(255,255,255,0.15)",
              border: "none",
              color: "#fff",
              padding: "8px 20px",
              borderRadius: 20,
              cursor: "pointer",
            }}
          >
            ✕ Close
          </button>
        </div>
      )}
    </div>
  );
}

// 4. Reasons I Love You
const reasons = [
  {
    front: "💫 Your Smile",
    back: "It literally stops time. Every. Single. Time.",
  },
  {
    front: "🌪️ Your Chaos",
    back: "You bring chaos everywhere and somehow it's my favourite thing.",
  },
  {
    front: "💬 Your Voice",
    back: "I could listen to you talk forever. Even when you're wrong 😂",
  },
  { front: "🤗 Your Hugs", back: "Home is wherever you are. Simple as that." },
  {
    front: "🧠 Your Mind",
    back: "You think differently and that makes you extraordinary.",
  },
  {
    front: "💖 Your Heart",
    back: "The way you love people — it's the most beautiful thing I've ever seen.",
  },
];

function ReasonsPage({ onNext }) {
  const [flipped, setFlipped] = useState({});
  return (
    <div style={pageStyle("#1a0a0a", "#2d0a1a")}>
      <Floaters />
      <div
        style={{
          position: "relative",
          zIndex: 1,
          padding: "24px 16px",
          maxWidth: 600,
          margin: "0 auto",
        }}
      >
        <h2 style={headingStyle}>Why I Love You 💕</h2>
        <p
          style={{
            color: "#f9c6d0",
            textAlign: "center",
            marginBottom: 20,
            fontStyle: "italic",
          }}
        >
          Tap each card to reveal 🌸
        </p>
        <div
          style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}
        >
          {reasons.map((r, i) => (
            <div
              key={i}
              onClick={() => setFlipped((f) => ({ ...f, [i]: !f[i] }))}
              style={{
                height: 130,
                borderRadius: 14,
                cursor: "pointer",
                background: flipped[i]
                  ? "linear-gradient(135deg,#e91e8c,#9c27b0)"
                  : "rgba(255,255,255,0.08)",
                border: "1px solid rgba(233,30,140,0.3)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                padding: 12,
                textAlign: "center",
                transition: "all 0.4s ease",
                boxShadow: flipped[i]
                  ? "0 4px 20px rgba(233,30,140,0.5)"
                  : "none",
              }}
            >
              <p style={{ color: "#fff", fontSize: 14, lineHeight: 1.5 }}>
                {flipped[i] ? r.back : r.front}
              </p>
            </div>
          ))}
        </div>
        <div style={{ textAlign: "center", marginTop: 24 }}>
          <button onClick={onNext} style={btnStyle("#e91e8c")}>
            Next 💖
          </button>
        </div>
      </div>
    </div>
  );
}

// 5. Love Quiz
const quizData = [
  {
    q: "What does Kajel bring to every room?",
    opts: ["Silence", "Chaos", "Boredom", "Nothing"],
    ans: 1,
  },
  {
    q: "What's Kajel's superpower?",
    opts: ["Flying", "Making me smile", "Invisibility", "Time travel"],
    ans: 1,
  },
  {
    q: "How does Kajel make me feel?",
    opts: ["Confused", "Annoyed", "Like the luckiest person alive", "Sleepy"],
    ans: 2,
  },
];

function QuizPage({ onNext }) {
  const [qi, setQi] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  const pick = (i) => {
    if (selected !== null) return;
    setSelected(i);
    if (i === quizData[qi].ans) setScore((s) => s + 1);
    setTimeout(() => {
      if (qi + 1 < quizData.length) {
        setQi(qi + 1);
        setSelected(null);
      } else setDone(true);
    }, 1000);
  };

  if (done)
    return (
      <div style={pageStyle("#0d1a0d", "#0a2e1a")}>
        <Floaters />
        <div
          style={{
            position: "relative",
            zIndex: 1,
            textAlign: "center",
            padding: "60px 24px",
            maxWidth: 480,
            margin: "0 auto",
          }}
        >
          <div style={{ fontSize: 72 }}>🎉</div>
          <h2 style={headingStyle}>
            You scored {score}/{quizData.length}!
          </h2>
          <p style={{ color: "#a8e6cf", fontSize: 18, marginBottom: 32 }}>
            {score === 3
              ? "Perfect score! You know us so well 💖"
              : "Not bad... but I know you better 😏"}
          </p>
          <button onClick={onNext} style={btnStyle("#4caf50")}>
            Next 💖
          </button>
        </div>
      </div>
    );

  const q = quizData[qi];
  return (
    <div style={pageStyle("#0d1a0d", "#0a2e1a")}>
      <Floaters />
      <div
        style={{
          position: "relative",
          zIndex: 1,
          padding: "40px 24px",
          maxWidth: 480,
          margin: "0 auto",
        }}
      >
        <h2 style={headingStyle}>Love Quiz 💚</h2>
        <p style={{ color: "#a8e6cf", textAlign: "center", marginBottom: 8 }}>
          Question {qi + 1}/{quizData.length}
        </p>
        <p
          style={{
            color: "#fff",
            fontSize: 18,
            textAlign: "center",
            marginBottom: 24,
            lineHeight: 1.6,
          }}
        >
          {q.q}
        </p>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {q.opts.map((o, i) => (
            <button
              key={i}
              onClick={() => pick(i)}
              style={{
                padding: "14px 20px",
                borderRadius: 12,
                border: "1px solid rgba(76,175,80,0.4)",
                background:
                  selected === null
                    ? "rgba(255,255,255,0.08)"
                    : i === q.ans
                      ? "rgba(76,175,80,0.5)"
                      : selected === i
                        ? "rgba(244,67,54,0.5)"
                        : "rgba(255,255,255,0.05)",
                color: "#fff",
                fontSize: 16,
                cursor: "pointer",
                textAlign: "left",
                transition: "all 0.3s",
              }}
            >
              {o}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

// 6. Do You Love Me?
function LoveMePage({ onNext }) {
  const [noPos, setNoPos] = useState({ x: 0, y: 0 });
  const [yesClicked, setYesClicked] = useState(false);
  const [noCount, setNoCount] = useState(0);
  const msgs = [
    "",
    "Nope, try again 😏",
    "Still no? Really? 🙄",
    "My girl... 😤",
    "KAJEL. 😂",
    "Okay fine, I'll wait 💕",
  ];

  const runAway = useCallback(() => {
    setNoCount((c) => c + 1);
    const x = (Math.random() - 0.5) * 260;
    const y = (Math.random() - 0.5) * 260;
    setNoPos({ x, y });
  }, []);

  if (yesClicked)
    return (
      <div style={pageStyle("#1a0a0a", "#2d0a1a")}>
        <Floaters />
        <div
          style={{
            position: "relative",
            zIndex: 1,
            textAlign: "center",
            padding: "60px 24px",
            maxWidth: 480,
            margin: "0 auto",
          }}
        >
          <div
            style={{
              fontSize: 80,
              animation: "heartbeat 0.8s ease-in-out infinite",
            }}
          >
            💖
          </div>
          <h2 style={{ ...headingStyle, fontSize: "clamp(1.5rem,6vw,2.5rem)" }}>
            I knew it! 🥹
          </h2>
          <p
            style={{
              color: "#f9c6d0",
              fontSize: 18,
              lineHeight: 1.8,
              marginBottom: 32,
              fontStyle: "italic",
            }}
          >
            "And I love you more than words can say,
            <br />
            more than songs can sing,
            <br />
            more than this little website can hold. 💕"
          </p>
          <button onClick={onNext} style={btnStyle("#e91e8c")}>
            Next 🌹
          </button>
        </div>
      </div>
    );

  return (
    <div style={pageStyle("#1a0a0a", "#2d0a1a")}>
      <Floaters />
      <div
        style={{
          position: "relative",
          zIndex: 1,
          textAlign: "center",
          padding: "60px 24px",
          maxWidth: 480,
          margin: "0 auto",
        }}
      >
        <div
          style={{
            fontSize: 72,
            animation: "heartbeat 1s ease-in-out infinite",
            marginBottom: 16,
          }}
        >
          🥺
        </div>
        <h2 style={headingStyle}>Do you love me? 💕</h2>
        {noCount > 0 && (
          <p style={{ color: "#f9a0b0", marginBottom: 16, fontSize: 16 }}>
            {msgs[Math.min(noCount, msgs.length - 1)]}
          </p>
        )}
        <div
          style={{
            position: "relative",
            height: 120,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 24,
          }}
        >
          <button
            onClick={() => setYesClicked(true)}
            style={{
              ...btnStyle("#e91e8c"),
              fontSize: 20,
              padding: "14px 36px",
              animation: "pulse 1.5s ease-in-out infinite",
            }}
          >
            Yes 💖
          </button>
          <button
            onMouseEnter={runAway}
            onTouchStart={runAway}
            style={{
              ...btnStyle("rgba(100,100,100,0.4)"),
              fontSize: 20,
              padding: "14px 36px",
              transform: `translate(${noPos.x}px, ${noPos.y}px)`,
              transition: "transform 0.4s cubic-bezier(0.34,1.56,0.64,1)",
              position: "relative",
            }}
          >
            No
          </button>
        </div>
      </div>
    </div>
  );
}

// 7. Birthday Finale
function FinalePage() {
  const [confetti] = useState(() =>
    Array.from({ length: 40 }, (_, i) => ({
      left: `${Math.random() * 100}%`,
      delay: `${Math.random() * 3}s`,
      color: ["#e91e8c", "#ffd700", "#9c27b0", "#f9c6d0", "#4caf50"][i % 5],
      size: 8 + Math.random() * 8,
    })),
  );
  return (
    <div style={pageStyle("#1a0a0a", "#2d0a1a")}>
      <Floaters />
      {confetti.map((c, i) => (
        <div
          key={i}
          style={{
            position: "fixed",
            left: c.left,
            top: "-10px",
            width: c.size,
            height: c.size,
            background: c.color,
            borderRadius: "50%",
            zIndex: 5,
            animation: `confettiFall 3s ease-in infinite`,
            animationDelay: c.delay,
          }}
        />
      ))}
      <div
        style={{
          position: "relative",
          zIndex: 10,
          textAlign: "center",
          padding: "40px 24px",
          maxWidth: 480,
          margin: "0 auto",
        }}
      >
        <div
          style={{
            fontSize: 72,
            animation: "heartbeat 0.8s ease-in-out infinite",
            marginBottom: 8,
          }}
        >
          🎂
        </div>
        <h1
          style={{
            fontSize: "clamp(2rem,8vw,3rem)",
            fontFamily: "Georgia, serif",
            background: "linear-gradient(135deg,#ffd700,#e91e8c,#9c27b0)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            marginBottom: 8,
          }}
        >
          Happy Birthday
        </h1>
        <h2
          style={{
            color: "#ffd700",
            fontSize: "clamp(1.8rem,7vw,2.8rem)",
            fontFamily: "Georgia, serif",
            marginBottom: 24,
          }}
        >
          Kajel! 🌹
        </h2>
        <div
          style={{
            background: "rgba(255,255,255,0.08)",
            borderRadius: 16,
            padding: 24,
            border: "1px solid rgba(233,30,140,0.3)",
            marginBottom: 28,
          }}
        >
          <p
            style={{
              color: "#f9c6d0",
              fontSize: 16,
              lineHeight: 1.9,
              fontStyle: "italic",
              fontFamily: "Georgia, serif",
            }}
          >
            "On your birthday, I want you to know —<br />
            you are the most beautiful chaos I've ever loved.
            <br />
            Every day with you is a gift I never want to return.
            <br />
            Here's to you, my girl. Forever and always. 💖"
          </p>
        </div>
        <div style={{ fontSize: 36, letterSpacing: 8 }}>🌹💖✨🎉💫🌸</div>
      </div>
    </div>
  );
}

// ── Navigation ────────────────────────────────────────────────────────────────
const PAGES = [
  "landing",
  "hero",
  "memory",
  "reasons",
  "quiz",
  "loveme",
  "finale",
];

export default function App() {
  const [page, setPage] = useState("landing");
  const idx = PAGES.indexOf(page);
  const next = () => setPage(PAGES[Math.min(idx + 1, PAGES.length - 1)]);

  const navLabels = ["🏠", "🌹", "📸", "💕", "💚", "🥺", "🎂"];

  return (
    <div
      style={{
        minHeight: "100vh",
        fontFamily: "sans-serif",
        position: "relative",
      }}
    >
      <MusicPlayer />

      {/* Nav dots */}
      {page !== "landing" && (
        <div
          style={{
            position: "fixed",
            bottom: 16,
            left: "50%",
            transform: "translateX(-50%)",
            display: "flex",
            gap: 8,
            zIndex: 999,
            background: "rgba(0,0,0,0.4)",
            backdropFilter: "blur(8px)",
            padding: "8px 16px",
            borderRadius: 30,
          }}
        >
          {PAGES.slice(1).map((p, i) => (
            <button
              key={p}
              onClick={() => setPage(p)}
              style={{
                width: 32,
                height: 32,
                borderRadius: "50%",
                border: "none",
                background: page === p ? "#e91e8c" : "rgba(255,255,255,0.15)",
                color: "#fff",
                fontSize: 14,
                cursor: "pointer",
                transition: "all 0.2s",
              }}
            >
              {navLabels[i + 1]}
            </button>
          ))}
        </div>
      )}

      {page === "landing" && <LandingPage onEnter={next} />}
      {page === "hero" && <HeroPage onNext={next} />}
      {page === "memory" && <MemoryPage onNext={next} />}
      {page === "reasons" && <ReasonsPage onNext={next} />}
      {page === "quiz" && <QuizPage onNext={next} />}
      {page === "loveme" && <LoveMePage onNext={next} />}
      {page === "finale" && <FinalePage />}
    </div>
  );
}

// ── Shared Styles ─────────────────────────────────────────────────────────────
function pageStyle(from, to) {
  return {
    minHeight: "100vh",
    background: `linear-gradient(135deg, ${from}, ${to})`,
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
  };
}
function btnStyle(bg) {
  return {
    background: bg,
    border: "none",
    color: "#fff",
    padding: "12px 28px",
    borderRadius: 25,
    fontSize: 16,
    cursor: "pointer",
    fontWeight: 600,
    boxShadow: "0 4px 15px rgba(0,0,0,0.3)",
    transition: "transform 0.2s, box-shadow 0.2s",
  };
}
const headingStyle = {
  fontSize: "clamp(1.5rem,6vw,2.2rem)",
  color: "#fff",
  fontFamily: "Georgia, serif",
  textAlign: "center",
  marginBottom: 16,
  textShadow: "0 2px 10px rgba(233,30,140,0.5)",
};
