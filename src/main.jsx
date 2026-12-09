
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

// December 10, 2026, 12:00 AM in India (IST).
// This is December 9, 2026, 6:30 PM UTC.
// const BIRTHDAY_UNLOCK_TIME = new Date(
//   "2026-12-10T18:30:00Z"
// ).getTime();
const BIRTHDAY_UNLOCK_TIME = Date.now() + 5 * 60 * 1000;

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

function getCountdown(now) {
  const difference = Math.max(0, BIRTHDAY_UNLOCK_TIME - now);

  return {
    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
    hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((difference / (1000 * 60)) % 60),
    seconds: Math.floor((difference / 1000) % 60)
  };
}

function BirthdayMusic({ playing, setPlaying }) {
  const audioRef = useRef(null);
  const timerRef = useRef(null);

  useEffect(() => {
    if (!playing) {
      clearInterval(timerRef.current);

      if (audioRef.current) {
        audioRef.current.oscillators.forEach(o => {
          try {
            o.stop();
          } catch {}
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

function BirthdayCountdown({ now }) {
  const countdown = getCountdown(now);

  const timeUnits = [
    { label: "DAYS", value: countdown.days },
    { label: "HOURS", value: countdown.hours },
    { label: "MINUTES", value: countdown.minutes },
    { label: "SECONDS", value: countdown.seconds }
  ];

  return (
    <main className="countdown-page">
      <div className="grain" />
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />

      <div className="countdown-card">
        <div className="countdown-heart">
          <Heart fill="currentColor" size={22} />
        </div>

        <p className="countdown-eyebrow">
          A LITTLE SURPRISE IS WAITING
        </p>

        <h1>
          Something special<br />
          <em>is on its way...</em>
        </h1>

        <p className="countdown-recipient">
          For our beautiful Divya ❤️
        </p>

        <div className="countdown-divider">
          <span />
          ♡
          <span />
        </div>

        <p className="countdown-message">
          Your birthday surprise is waiting.
          <br />
          But good things are worth waiting for! 🤭
        </p>

        <div className="countdown-timer">
          {timeUnits.map(unit => (
            <div className="countdown-unit" key={unit.label}>
              <div className="countdown-number">
                {String(unit.value).padStart(2, "0")}
              </div>
              <span>{unit.label}</span>
            </div>
          ))}
        </div>

        <div className="countdown-bottom">
          <Sparkles size={15} />
          Opens at midnight · India time
          <Sparkles size={15} />
        </div>

        <p className="countdown-footer">
          Until then, no peeking, birthday girl! 😂❤️
        </p>
      </div>
    </main>
  );
}

function App() {
  const [name, setName] = useState("Divya");
  const [editingName, setEditingName] = useState(false);
  const [opened, setOpened] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [confetti, setConfetti] = useState([]);
  const [showMemories, setShowMemories] = useState(false);

  // Update the browser time every second.
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const timer = window.setInterval(() => {
      setNow(Date.now());
    }, 1000);

    return () => window.clearInterval(timer);
  }, []);

  // Keep the entire website locked until midnight in India.
  const isBirthdayUnlocked = now >= BIRTHDAY_UNLOCK_TIME;

  const celebrate = () => {
    setOpened(true);
    setConfetti(createConfetti());
    setPlaying(true);

    window.setTimeout(() => setConfetti([]), 5500);
  };

  const imagePath = (fileName) =>
    `${import.meta.env.BASE_URL}images/${fileName}`;

  // Show only the countdown before the birthday.
  if (!isBirthdayUnlocked) {
    return <BirthdayCountdown now={now} />;
  }

  // The complete birthday website appears after midnight.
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
            <form
              onSubmit={e => {
                e.preventDefault();
                setEditingName(false);
              }}
            >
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
            <p>Happiest Birthdayyyyy, {name}aaaa! ❤️🎂😘</p>

            <p>Helloooo birthday girl! 🥳❤️</p>

            <p>
              Sooo, today is all about you. The prettiest collection
              of aesthetic pictures, the sweetest voice on my phone,
              and the biggest source of random distractions in my day. 😂❤️
            </p>

            <p>
              I don't know how you do it, but even through a simple
              audio call, you somehow manage to make ordinary moments
              feel special. And those pictures of yours? Okay, okay,
              I won't compliment you too much. I don't want your
              attitude reaching another level! 🤭😂
            </p>

            <p>
              I wish I could be there to celebrate with you, steal
              some birthday cake, tease you endlessly and listen
              to all your stories without worrying about the distance.
            </p>

            <p>
              Until that day comes, I'll keep sending you my unlimited
              nonsense, stealing your attention and reminding you
              how special you are.
            </p>

            <p>
              I hope this year brings you endless happiness, beautiful
              opportunities, crazy adventures, success beyond your
              expectations and a million reasons to smile.
            </p>

            <p>
              Stay gorgeous, stay crazy, stay a little dramatic,
              and please keep being YOU. ❤️
            </p>

            <p>
              And remember, madam, you have someone here who genuinely
              loves your company, misses your random conversations
              when they're absent, and is always happy to see your
              name pop up on the phone. ❤️
            </p>

            <p>
              Love uuuuu baby! Alllllllll the love, hugs, kisses
              and happiness in the world for youuuuu! 😘😘😘🫂
            </p>

            <p>
              Happy Birthday once again, my favourite human! ❤️
            </p>

            <p>
              P.S. One day, let's turn those audio calls into an
              actual conversation sitting across from each other.
              And yes, I'll still let you say "Listen to me first!" 😂❤️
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

          <div className="memory-description">
            <p>
              I honestly don't know how we became this close, but I'm
              so glad we did. And if I could go back, I wouldn't
              change a single thing.
            </p>

            <p>
              Somewhere between our random conversations, silly
              arguments, endless stories and laughter, you became
              someone I hold incredibly close to my heart.
            </p>

            <p>
              I hope we never run out of things to talk about,
              reasons to laugh, or little moments that make our
              bond special.
            </p>

            <p>
              And honestly, I don't think you realise how much your
              calls have become a part of my everyday life. I miss
              hearing your voice when we don't get to talk. Sometimes,
              I feel like I just can't go a day without our
              conversations. ❤️
            </p>

            <p>
              But at the same time, I'm mature enough to understand
              that we both have our own goals, responsibilities and
              personal space. I'll never want you to feel that you
              have to call me or make time for me out of obligation.
              I respect your privacy, your time and everything
              you're working towards. I want to see you grow,
              achieve your dreams and become the happiest version
              of yourself.
            </p>

            <p>
              And no matter how much I tease you, remember that
              you'll always be my little baby — someone I'll happily
              pamper, annoy, care for, guide and cheer for. I'll
              always try to be someone you can count on whenever
              you need a little advice, support or encouragement. ❤️
            </p>

            <p>
              Here's to more stories, more random talks, more
              arguments, more laughter and countless beautiful
              memories waiting for us.
            </p>

            <p>
              Stay my adorable little troublemaker, Divya.
              Lots and lots of love, baby! 🥹❤️
            </p>
          </div>

          {/* FUTURE PROMISE BUTTON */}
          <button
            className="outline-button promise-trigger"
            onClick={() => setShowMemories(true)}
          >
            A little promise for the future
            <Heart size={15} />
          </button>

          <p className="click-hint">
            ✨ Psst... there's a little surprise waiting for you. Tap here! ♡
          </p>

          {/* FUTURE PROMISE POPUP */}
          {showMemories && (
            <div
              className="promise-overlay"
              onClick={() => setShowMemories(false)}
            >
              <div
                className="promise-modal"
                onClick={e => e.stopPropagation()}
              >
                <button
                  className="promise-close"
                  onClick={() => setShowMemories(false)}
                  aria-label="Close popup"
                >
                  ×
                </button>

                <div className="promise-heart">♡</div>

                <p className="section-kicker">
                  A LITTLE SECRET FOR YOU
                </p>

                <h2>
                  The mystery behind<br />
                  <em>your aesthetic pictures!</em> 🤭
                </h2>

                <div className="promise-text">
                  <p>I have a small complaint, madam! 😂</p>

                  <p>
                    You keep sending me beautiful aesthetic pictures —
                    pretty skies, coffee cups, sunsets and perfectly
                    captured little moments. Honestly, your photography
                    skills deserve an award! ❤️
                  </p>

                  <p>
                    But there's just one tiny problem...
                    <strong> WHERE IS THE PHOTOGRAPHER'S FACE? </strong> 😂
                  </p>

                  <p>
                    Are you secretly trying to become the world's most
                    mysterious aesthetic queen? 🤭 I keep admiring your
                    masterpieces, but I'm still waiting for the artist
                    herself to make an appearance!
                  </p>
                </div>

                <div className="promise-ending">
                  P.S. One day, I want a picture with you.
                  No hiding, no mysterious angles, no excuses.
                  Just us! Deal, baby? 😘❤️
                </div>

                <p className="promise-footer">
                  Your number one admirer! ❤️
                </p>

                <button
                  className="surprise-button promise-done"
                  onClick={() => setShowMemories(false)}
                >
                  Okayyy, my aesthetic queen! 😂
                </button>
              </div>
            </div>
          )}
        </div>

        {/* PHOTO GALLERY */}
        <div className="memory-gallery">
          <div className="gallery-heading">
            <span>♡</span>
            <h3>A few little aesthetics</h3>
            <p>Two pictures, countless reasons to smile.</p>
          </div>

          <div className="gallery-grid">
            <img
              src={imagePath("2.jpg")}
              alt="Birthday memory 1"
            />

            <img
              src={imagePath("aestectic.jpg")}
              alt="Birthday memory 2"
            />
          </div>

          <span className="frame-caption">
            little moments, beautiful smiles ♡
          </span>
        </div>
      </section>

      {/* FOOTER */}
      <footer>
        <div className="footer-heart">♡</div>

        <h2>Keep shining, always.</h2>

        <p>Happy Birthday, {name}.</p>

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

            <img
              className="surprise-image"
              src={imagePath("3.jpg")}
              alt="A special birthday surprise"
            />

            <p>
              <em>One last thing, Divya…</em> ❤️
            </p>

            <p>
              You are truly one of my favourite people, and I hope
              you never forget how special you are.
            </p>

            <p>
              May your life always be filled with beautiful moments,
              peaceful sunsets, endless happiness, unexpected adventures,
              and a million reasons to smile.
            </p>

            <p>
              Keep capturing the little beauties of life, keep being
              your effortlessly aesthetic self, and never stop shining
              in your own way. ✨
            </p>

            <p>
              You deserve all the love, laughter, success, and happiness
              this world has to offer.
            </p>

            <p>
              And one tiny birthday request…
              Please save me a piece of your birthday cake! 😂🎂
            </p>

            <p>
              <strong>
                Stay gorgeous, my aesthetic queen. Keep being YOU! ❤️
              </strong>
            </p>
          </div>
        </div>
      )}
    </main>
  );
}

createRoot(document.getElementById("root")).render(<App />);
