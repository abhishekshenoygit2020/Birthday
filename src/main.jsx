import React, { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { Heart, Music2, Music, Sparkles, Gift, ArrowDown, Volume2 } from "lucide-react";
import "./style.css";

function createConfetti() {
  return Array.from({ length: 75 }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    delay: Math.random() * 1.2,
    duration: 2.5 + Math.random() * 2.5,
    hue: [3, 345, 25, 42, 330][i % 5],
    drift: (Math.random() - 0.5) * 180
  }));
}

function BirthdayMusic({ playing, setPlaying }) {
  const audioRef = useRef(null);
  const notesRef = useRef([]);
  const timerRef = useRef(null);

  useEffect(() => {
    if (!playing) {
      clearInterval(timerRef.current);
      if (audioRef.current) {
        audioRef.current.oscillators.forEach(o => { try { o.stop(); } catch {} });
        audioRef.current.context.close();
        audioRef.current = null;
      }
      return;
    }
    // A soft, original ambient arpeggio generated in the browser.
    // Browsers require a user gesture before audio can start.
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;
    const context = new AudioContext();
    const master = context.createGain();
    master.gain.value = 0.035;
    master.connect(context.destination);
    const notes = [261.63, 329.63, 392.00, 493.88, 392.00, 329.63, 293.66, 349.23];
    let index = 0;
    const oscillators = [];
    const playNote = () => {
      const osc = context.createOscillator();
      const gain = context.createGain();
      osc.type = "sine";
      osc.frequency.value = notes[index % notes.length];
      gain.gain.setValueAtTime(0.0001, context.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.7, context.currentTime + 0.12);
      gain.gain.exponentialRampToValueAtTime(0.0001, context.currentTime + 1.15);
      osc.connect(gain);
      gain.connect(master);
      osc.start();
      osc.stop(context.currentTime + 1.2);
      oscillators.push(osc);
      index++;
    };
    playNote();
    timerRef.current = setInterval(playNote, 520);
    audioRef.current = { context, oscillators };
    return () => {
      clearInterval(timerRef.current);
      context.close().catch(() => {});
      audioRef.current = null;
    };
  }, [playing]);

  return (
    <button className="music-button" onClick={() => setPlaying(v => !v)} aria-label={playing ? "Turn music off" : "Turn music on"}>
      {playing ? <Music size={17} /> : <Music2 size={17} />}
      <span>{playing ? "Music on" : "Play music"}</span>
    </button>
  );
}

function App() {
  const [name, setName] = useState("My favourite human");
  const [editingName, setEditingName] = useState(false);
  const [opened, setOpened] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [confetti, setConfetti] = useState([]);
  const [showMemories, setShowMemories] = useState(false);

  const celebrate = () => {
    setOpened(true);
    setConfetti(createConfetti());
    setPlaying(true);
    window.setTimeout(() => setConfetti([]), 5500);
  };

  return (
    <main>
      <div className="grain" />
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <BirthdayMusic playing={playing} setPlaying={setPlaying} />
      {confetti.map(piece => (
        <i key={piece.id} className="confetti" style={{
          left: `${piece.left}%`, animationDelay: `${piece.delay}s`,
          animationDuration: `${piece.duration}s`,
          background: `hsl(${piece.hue} 75% 72%)`,
          "--drift": `${piece.drift}px`
        }} />
      ))}

      <section className="hero">
        <div className="eyebrow"><span /> A DAY MADE FOR YOU <span /></div>
        <div className="hero-heart"><Heart fill="currentColor" size={19} /></div>
        <p className="pretitle">To someone who makes life brighter</p>
        <h1>Happy Birthday<span className="title-dot">.</span></h1>
        <div className="recipient">
          {editingName ? (
            <form onSubmit={e => { e.preventDefault(); setEditingName(false); }}>
              <input value={name} onChange={e => setName(e.target.value)} autoFocus maxLength="32" />
              <button type="submit">Save</button>
            </form>
          ) : (
            <button className="name-button" onClick={() => setEditingName(true)} title="Click to personalise">
              {name} <span className="edit-hint">✎</span>
            </button>
          )}
        </div>
        <p className="intro">Today is all about celebrating you — your kind heart,<br className="desktop-break" /> your beautiful soul, and all the joy you bring.</p>
        <button className="surprise-button" onClick={celebrate}>
          <Gift size={18} /> {opened ? "A little more love for you" : "Open your little surprise"} <span>♡</span>
        </button>
        <div className="scroll-cue"><span>SCROLL TO FEEL THE LOVE</span><ArrowDown size={15} /></div>
      </section>

      <section className="letter-section" id="letter">
        <div className="section-kicker">A NOTE FROM THE HEART</div>
        <div className="letter-card">
          <div className="letter-flower">✿</div>
          <p className="script">Dear {name},</p>
          <h2>Some people make<br /><em>ordinary days special.</em></h2>
          <div className="letter-copy">
            <p>And then there are people like you, who make life itself feel a little more beautiful.</p>
            <p>Thank you for the laughter, the random conversations, the memories, and for being the kind of friend who makes the world feel warmer. I hope this new chapter brings you the same happiness you so effortlessly bring to the people around you.</p>
            <p>May your wishes find their way to you, may your smile never fade, and may you always have a reason to celebrate.</p>
          </div>
          <p className="signature">With lots of love, <span>♡</span></p>
        </div>
      </section>

      <section className="wishes-section">
        <div className="section-kicker">A FEW WISHES FOR YOU</div>
        <h2>May your year be filled with…</h2>
        <div className="wish-grid">
          <article className="wish-card"><span>✧</span><h3>Little joys</h3><p>Beautiful moments hidden in ordinary days.</p></article>
          <article className="wish-card"><span>♡</span><h3>Big dreams</h3><p>The courage to chase everything your heart wants.</p></article>
          <article className="wish-card"><span>☼</span><h3>Real happiness</h3><p>People, places and memories that feel like sunshine.</p></article>
        </div>
      </section>

      <section className="memory-section">
        <div className="memory-content">
          <div className="section-kicker">MORE MEMORIES TO COME</div>
          <h2>This is just one page<br /><em>in your beautiful story.</em></h2>
          <p>Here's to more spontaneous plans, uncontrollable laughter, long talks, and memories we'll smile about for years.</p>
          <button className="outline-button" onClick={() => setShowMemories(v => !v)}>
            {showMemories ? "Hide our memory note" : "A promise for the year ahead"} <Heart size={15} />
          </button>
          {showMemories && <div className="memory-note">More photos, more adventures, more inside jokes — and a friendship that keeps growing. The best memories are still waiting for us. ♡</div>}
        </div>
        <div className="photo-frame">
          <div className="photo-placeholder">
            <span className="photo-icon">♡</span>
            <strong>Your favourite memory goes here</strong>
            <small>Replace this space with a photo of you both</small>
          </div>
          <span className="frame-caption">the good old days & the days to come</span>
        </div>
      </section>

      <footer>
        <div className="footer-heart">♡</div>
        <h2>Keep shining, always.</h2>
        <p>Happy Birthday, {name}.</p>
        <span className="footer-small">MADE WITH LOVE · JUST FOR YOU</span>
      </footer>

      {opened && (
        <div className="surprise-overlay" role="dialog" aria-modal="true" aria-label="Birthday surprise">
          <div className="surprise-modal">
            <button className="close-modal" onClick={() => setOpened(false)} aria-label="Close">×</button>
            <div className="modal-sparkle"><Sparkles size={25} /></div>
            <p className="script">A little reminder…</p>
            <h2>You are loved<br /><em>more than you know.</em></h2>
            <p>Never stop being wonderfully, unapologetically you. The world is better with you in it.</p>
            <div className="cake">🎂</div>
            <button className="surprise-button modal-button" onClick={() => setOpened(false)}>Lots of love <Heart size={16} fill="currentColor" /></button>
          </div>
        </div>
      )}
    </main>
  );
}

createRoot(document.getElementById("root")).render(<App />);
