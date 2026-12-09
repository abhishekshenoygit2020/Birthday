
import React, { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  Heart,
  Music2,
  Music,
  Sparkles,
  Gift,
  ArrowDown
} from "lucide-react";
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
  const timerRef = useRef(null);

  useEffect(() => {
    if (!playing) {
      clearInterval(timerRef.current);

      if (audioRef.current) {
        audioRef.current.oscillators.forEach(o => {
          try { o.stop(); } catch {}
        });

        audioRef.current.context.close();
        audioRef.current = null;
      }

      return;
    }

    const AudioContext =
      window.AudioContext || window.webkitAudioContext;

    if (!AudioContext) return;

    const context = new AudioContext();
    const master = context.createGain();

    master.gain.value = 0.035;
    master.connect(context.destination);

    const notes = [
      261.63, 329.63, 392.00, 493.88,
      392.00, 329.63, 293.66, 349.23
    ];

    let index = 0;
    const oscillators = [];

    const playNote = () => {
      const osc = context.createOscillator();
      const gain = context.createGain();

      osc.type = "sine";
      osc.frequency.value = notes[index % notes.length];

      gain.gain.setValueAtTime(0.0001, context.currentTime);
      gain.gain.exponentialRampToValueAtTime(
        0.7,
        context.currentTime + 0.12
      );
      gain.gain.exponentialRampToValueAtTime(
        0.0001,
        context.currentTime + 1.15
      );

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
    <button
      className="music-button"
      onClick={() => setPlaying(v => !v)}
      aria-label={playing ? "Turn music off" : "Turn music on"}
    >
      {playing ? <Music size={17} /> : <Music2 size={17} />}
      <span>{playing ? "Music on" : "Play music"}</span>
    </button>
  );
}

function App() {
  const [name, setName] = useState("Divya");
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
        <i
          key={piece.id}
          className="confetti"
          style={{
            left: `${piece.left}%`,
            animationDelay: `${piece.delay}s`,
            animationDuration: `${piece.duration}s`,
            background: `hsl(${piece.hue} 75% 72%)`,
            "--drift": `${piece.drift}px`
          }}
        />
      ))}

      {/* HERO SECTION */}
      <section className="hero">
        <div className="eyebrow">
          <span /> A DAY MADE FOR YOU <span />
        </div>

        <div className="hero-heart">
          <Heart fill="currentColor" size={19} />
        </div>

        <p className="pretitle">
          To the most unexpected and beautiful part of my life
        </p>

        <h1>
          Happy Birthday<span className="title-dot">.</span>
        </h1>

        <div className="recipient">
          {editingName ? (
            <form onSubmit={e => {
              e.preventDefault();
              setEditingName(false);
            }}>
              <input
                value={name}
                onChange={e => setName(e.target.value)}
                autoFocus
                maxLength="32"
              />
              <button type="submit">Save</button>
            </form>
          ) : (
            <button
              className="name-button"
              onClick={() => setEditingName(true)}
              title="Click to personalise"
            >
              {name} <span className="edit-hint">✎</span>
            </button>
          )}
        </div>

        <p className="intro">
          Who knew a random friendship could become<br className="desktop-break" />
          one of the most special parts of everyday life?
        </p>

        <button className="surprise-button" onClick={celebrate}>
          <Gift size={18} />
          {opened ? "A little more love for you" : "Open your little surprise"}
          <span>♡</span>
        </button>

        <div className="scroll-cue">
          <span>SCROLL TO FEEL THE LOVE</span>
          <ArrowDown size={15} />
        </div>
      </section>

      {/* LETTER SECTION */}
      <section className="letter-section" id="letter">
        <div className="section-kicker">
          A RANDOM THOUGHT?
        </div>

        <div className="letter-card">
          <div className="letter-flower">✿</div>

          <p className="script">Dear {name},</p>

          <h2>
            Who knew a stranger<br />
            <em>could become so special?</em>
          </h2>

          <div className="letter-copy">
            <p>
             Happiest Birthdayyyyy, Divyaaaaa! ❤️🎂😘
              
            </p>

            <p>
             Helloooo birthday girl! 🥳❤️
            </p>

            <p>
             Sooo, today is all about you. The prettiest collection of aesthetic pictures, the sweetest voice on my phone, and the biggest source of random distractions in my day. 😂❤️

I don't know how you do it, but even through a simple audio call, you somehow manage to make ordinary moments feel special. And those pictures of yours? Okay, okay, I won't compliment you too much. I don't want your attitude reaching another level! 🤭😂

I wish I could be there to celebrate with you, steal some birthday cake, tease you endlessly and listen to all your stories without worrying about the distance.

Until that day comes, I'll keep sending you my unlimited nonsense, stealing your attention and reminding you how special you are.

I hope this year brings you endless happiness, beautiful opportunities, crazy adventures, success beyond your expectations and a million reasons to smile.

Stay gorgeous, stay crazy, stay a little dramatic, and please keep being YOU. ❤️

And remember, madam, you have someone here who genuinely loves your company, misses your random conversations when they're absent, and is always happy to see your name pop up on the phone. ❤️

Love uuuuu baby! Alllllllll the love, hugs, kisses and happiness in the world for youuuuu! 😘😘😘🫂

Happy Birthday once again, my favourite human! ❤️

P.S. One day, let's turn those audio calls into an actual conversation sitting across from each other. And yes, I'll still let you say "Listen to me first!" 😂❤️
            </p>

         
          </div>

          <p className="signature">
            Always wishing the best for you, <span>♡</span>
          </p>
        </div>
      </section>

      {/* WISHES SECTION */}
      <section className="wishes-section">
        <div className="section-kicker">
          THINGS I HOPE LIFE GIVES YOU
        </div>

        <h2>May your year be filled with…</h2>

        <div className="wish-grid">
          <article className="wish-card">
            <span>✧</span>
            <h3>Endless happiness</h3>
            <p>
              More reasons to smile, laugh and enjoy
              even the smallest moments.
            </p>
          </article>

          <article className="wish-card">
            <span>♡</span>
            <h3>Beautiful dreams</h3>
            <p>
              May you achieve everything you've been
              wishing and working for.
            </p>
          </article>

          <article className="wish-card">
            <span>☼</span>
            <h3>Peace & success</h3>
            <p>
              Good health, genuine people and a life
              full of beautiful surprises.
            </p>
          </article>
        </div>
      </section>

      {/* FRIENDSHIP SECTION */}
      <section className="memory-section">
        <div className="memory-content">
          <div className="section-kicker">
            OUR LITTLE WORLD
          </div>

          <h2>
            From random conversations<br />
            <em>to favourite memories.</em>
          </h2>

          <p>
            I don't know how we became this close,
            but I know I wouldn't want to change it.
            Here's to more stories, more random talks,
            more arguments, more laughter and many
            beautiful memories waiting for us.
          </p>

          <button
            className="outline-button"
            onClick={() => setShowMemories(v => !v)}
          >
            {showMemories
              ? "Hide our little promise"
              : "A little promise for the future"}
            <Heart size={15} />
          </button>

          {showMemories && (
            <div className="memory-note">
              One day, let's finally meet in person.
              No phone screens, no distance —
              just a real conversation, lots of laughter
              and probably a few arguments too! 😂
              Until then, let's keep collecting these
              little moments. The best memories are
              still waiting for us. ♡
            </div>
          )}
        </div>

        <div className="photo-frame">
          <div className="photo-placeholder">
            <span className="photo-icon">♡</span>
            <strong>A memory we have yet to create</strong>
            <small>
              One day, this space will hold our first picture together.
            </small>
          </div>

          <span className="frame-caption">
            someday, not just through a screen ♡
          </span>
        </div>
      </section>

      {/* FOOTER */}
      <footer>
        <div className="footer-heart">♡</div>

        <h2>Keep shining, always.</h2>

        <p>
          Happy Birthday, {name}.
        </p>

        <span className="footer-small">
          MADE WITH LOVE · JUST FOR YOU
        </span>
      </footer>

      {/* BIRTHDAY SURPRISE MODAL */}
      {opened && (
        <div
          className="surprise-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Birthday surprise"
        >
          <div className="surprise-modal">
            <button
              className="close-modal"
              onClick={() => setOpened(false)}
              aria-label="Close"
            >
              ×
            </button>

            <div className="modal-sparkle">
              <Sparkles size={25} />
            </div>

            <p className="script">
              One last thing, {name}…
            </p>

            <h2>
              You are one of<br />
              <em>my favourite people.</em>
            </h2>

            <p>
              Thank you for making ordinary days
              a little more special. Never stop being
              the wonderful person you are.
            </p>

            <div className="cake">🎂</div>

            <p>
              And please save me a piece of birthday cake! 😂
            </p>

            <button
              className="surprise-button modal-button"
              onClick={() => setOpened(false)}
            >
              Lots of love <Heart size={16} fill="currentColor" />
            </button>
          </div>
        </div>
      )}
    </main>
  );
}

createRoot(document.getElementById("root")).render(<App />);
