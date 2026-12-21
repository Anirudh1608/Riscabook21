import { useRef, useState } from "react";
import HTMLFlipBook from "react-pageflip";
import { motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Music2,
  Volume2,
  VolumeX,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  X,
  Sparkles,
  BookOpen,
} from "lucide-react";

type Page = {
  title: string;
  body: string;
  theme: string;
  decor: string;
  notes?: string[];
};

const pages: Page[] = [
  {
    title: "Happy 21st, Madam Ji!",
    body: "Happy 21st Birthday to the girl who somehow went from a random Instagram conversation to becoming such an important part of my life. ❤️",
    theme: "birthday",
    decor: "A little celebration, just for you.",
    notes: ["twenty-one looks lovely on you", "make a wish ✨"],
  },
  {
    title: "It started with Instagram",
    body: "Funny how one app, one conversation and two strangers could lead to this.\n\nI never thought that replying to you would eventually give me someone I would look forward to talking to every day.",
    theme: "instagram",
    decor: "One little reply. So many chapters.",
  },
  {
    title: "Our night conversations",
    body: "Somehow, nights became our time.\n\nOne conversation would turn into another, and suddenly it would be way too late to sleep.\n\nSome of my favourite memories are simply those long conversations with you.",
    theme: "night",
    decor: "Somewhere between goodnight and one more thing…",
  },
  {
    title: "15 Months",
    body: "15 months.\n\nIt doesn't sound like a lifetime, but somehow you've become part of so many of my everyday thoughts, habits and memories.",
    theme: "timeline",
    decor: "15 little stars for 15 months.",
  },
  {
    title: "MADAM JI",
    body: "I don't even remember exactly when you became 'Madam Ji'… but now it just feels wrong to call you anything else. 😂❤️",
    theme: "royal",
    decor: "Her Royal Madam-ness 👑",
  },
  {
    title: "YADAV JI",
    body: "And then there's Yadav Ji. 😂\n\nTwo names that somehow became our own little language.",
    theme: "yadav",
    decor: "An exclusive title. No explanation needed.",
  },
  {
    title: "Krishna",
    body: "Some names are just names. Some names carry a feeling.\n\nKrishna will always remind me of something peaceful, beautiful and special.",
    theme: "krishna",
    decor: "A little peace, a little music.",
  },
  {
    title: "Our chats",
    body: "A little space for the conversations worth keeping. Add your real screenshots or write the lines only the two of you understand.",
    theme: "chats",
    decor: "Real conversations go here.",
    notes: [
      "one more thing…",
      "wait, listen 😂",
      "okay, goodnight…",
      "five minutes later: still talking",
    ],
  },
  {
    title: "The things we talk about at 2 AM",
    body: "From serious conversations to completely useless nonsense 😂\n\nSomehow, I never got tired of talking to you.",
    theme: "night",
    decor: "2:00 AM — one last message?",
  },
  {
    title: "Things I like about you",
    body: "A few little things that make you, wonderfully you.",
    theme: "notes",
    notes: [
      "Your kindness",
      "Your creativity",
      "Your curiosity",
      "Your determination",
      "Your smile",
      "The way you make ordinary chats memorable",
    ],
    decor: "Little things. Big reasons.",
  },
  {
    title: "Things only we understand",
    body: "Madam Ji. Yadav Ji. Our inside jokes, our funny conversations, our little phrases and memories that only we understand.",
    theme: "collage",
    notes: [
      "Madam Ji 👑",
      "Yadav Ji 😂",
      "our own little language",
      "no context needed",
    ],
    decor: "No context required 😂",
  },
  {
    title: "Your favourite things",
    body: "Harry Potter 🪄\nYellow 💛\nPainting 🎨\nGuitar 🎸\nBooks 📚\nTravel ✈️\nJhumkas 💎",
    theme: "favourites",
    decor: "A little collection of things that feel like you.",
  },
  {
    title: "The free bird",
    body: "You want to see the world, visit every country and experience everything life has to offer.\n\nI hope you never lose that part of yourself.",
    theme: "travel",
    decor: "Paris is waiting somewhere in the story. 🇫🇷",
  },
  {
    title: "Your passport has a lot of pages waiting",
    body: "I hope you fill every one of them with stories.\n\nParis · London · Switzerland · Italy · Japan · New York",
    theme: "passport",
    decor: "One day, one stamp at a time.",
    notes: [
      "PARIS · FRANCE",
      "LONDON · UK",
      "SWITZERLAND",
      "ITALY",
      "JAPAN",
      "NEW YORK · USA",
    ],
  },
  {
    title: "If you were a colour",
    body: "You'd be yellow.\n\nBright, warm and impossible not to notice. 💛",
    theme: "yellow",
    decor: "A little sunshine, wherever you go.",
  },
  {
    title: "Keep creating",
    body: "Never stop making things with your hands, your imagination and your heart. The world needs more of the beautiful things you create.",
    theme: "art",
    decor: "Paint outside the lines sometimes.",
  },
  {
    title: "Keep playing",
    body: "Keep playing your favourite songs, learning new chords and finding little pieces of yourself in music.",
    theme: "music",
    decor: "Your next favourite song is still out there.",
  },
  {
    title: "Things I wish for you",
    body: "Success. Happiness. Good health. Confidence. Beautiful friendships. Travel around the world. Dreams coming true. Peace. Endless opportunities.",
    theme: "wishes",
    decor: "May life be gentle and generous with you.",
  },
  {
    title: "Welcome to 21",
    body: "21 is the beginning of another beautiful chapter.\n\nDon't be afraid to make mistakes, change your mind, dream bigger and choose yourself.",
    theme: "door",
    decor: "Here's to the next chapter.",
  },
  {
    title: "21 things I want you to know",
    body: "",
    theme: "twentyone",
    notes: [
      "You're special.",
      "You're stronger than you think.",
      "Your craziness is adorable. 😂",
      "Your dreams matter.",
      "You deserve happiness.",
      "Never stop being curious.",
      "Keep exploring the world.",
      "Keep creating beautiful things.",
      "Keep playing your favourite songs.",
      "Never doubt your abilities.",
      "Your smile is precious.",
      "Take care of yourself.",
      "Don't be afraid to start again.",
      "Choose happiness.",
      "Surround yourself with good people.",
      "Never stop dreaming.",
      "Make unforgettable memories.",
      "Be proud of how far you've come.",
      "Enjoy the little things.",
      "The world has so much waiting for you.",
      "Never forget how loved you are. ❤️",
    ],
    decor: "21 little reminders, for every kind of day.",
  },
  {
    title: "From your PA",
    body: "15 months ago, you were just a person I met on Instagram. Today, you're Madam Ji, Yadav Ji, my late-night conversation partner, my favourite notification and someone I genuinely care about.\n\nHappy 21st Birthday. ❤️\n\nMay this be the year you start filling your passport, chasing your dreams and becoming everything you want to be.\n\nAnd Madam Ji… don't change too much, okay? I quite like you exactly like this. 🥹💛",
    theme: "letter",
    decor: "With lots of love ❤️ · From your PA",
  },
];

function ScrapPage({
  page,
  index,
}: {
  page: Page;
  index: number;
}) {
  const symbols: Record<string, string> = {
    birthday: "✦ 21 ✦",
    instagram: "◎",
    night: "☾",
    timeline: "✧ 15 ✧",
    royal: "♛",
    yadav: "✦",
    krishna: "♬",
    chats: "···",
    notes: "♡",
    collage: "✿",
    favourites: "✧",
    travel: "✈",
    passport: "PASSPORT",
    yellow: "☼",
    art: "✿",
    music: "♫",
    wishes: "☆",
    door: "21",
    twentyone: "21",
  };

  return (
    <div className={`paper-page ${page.theme}`}>
      <div className="page-top">
        <span>21 LITTLE CHAPTERS OF YOU</span>
        <span>{String(index + 1).padStart(2, "0")}</span>
      </div>

      <div className="paper-inner">
        <div className="tape tape-one" />
        <div className="flower flower-one">✿</div>
        <div className="flower flower-two">✿</div>

        <div
          className={`illustration illustration-${page.theme}`}
          aria-hidden="true"
        >
          <span>{symbols[page.theme] || "✧"}</span>
          <i />
          <b />
        </div>

        <h2>{page.title}</h2>

        {page.theme === "timeline" && (
          <div className="star-line">
            {Array.from({ length: 15 }, (_, i) => (
              <span key={i}>✦</span>
            ))}
          </div>
        )}

        {page.theme === "twentyone" ? (
          <div className="twenty-grid">
            {page.notes?.map((n, i) => (
              <div className="tiny-note" key={i}>
                <b>{i + 1}</b>
                {n}
              </div>
            ))}
          </div>
        ) : page.notes ? (
          <div
            className={`note-grid ${
              page.theme === "chats" ? "chat-notes" : ""
            }`}
          >
            {page.notes.map((n, i) => (
              <div className="sticky" key={i}>
                {page.theme === "chats" && (
                  <span className="chat-dot">
                    {i % 2 === 0 ? "PA" : "MJ"}
                  </span>
                )}
                {n}
              </div>
            ))}
          </div>
        ) : null}

        {page.body && <p className="page-body">{page.body}</p>}

        {page.theme === "chats" && (
          <p className="fiction-note">
            A little doodle of our late-night chat energy — not a screenshot,
            just the feeling. 💛
          </p>
        )}

        <p className="scribble">{page.decor}</p>

        <div className="page-footer">
          made with love · Madam Ji <span>♥</span>
        </div>
      </div>
    </div>
  );
}

function DreamCard() {
  const [flipped, setFlipped] = useState(false);
  const [angle, setAngle] = useState(0);

  return (
    <div className="card-stage">

      {/* Navy LBSNAA neck strap */}
      <div className="lanyard">
        <div className="strap-loop">
          LBSNAA · ला. ब. शा. रा. प्र. अ.
        </div>

        <div className="strap-tail">
          लाल बहादुर शास्त्री राष्ट्रीय प्रशासन अकादमी ·
          LAL BAHADUR SHASTRI NATIONAL ACADEMY OF ADMINISTRATION
        </div>

        <div className="metal-clip">
          <span />
        </div>
      </div>

      {/* Flipping ID card */}
      <motion.div
        className="id-holder"
        animate={{
          rotateY: flipped ? 180 : 0,
          rotateZ: angle,
        }}
        transition={{
          type: "spring",
          stiffness: 90,
          damping: 15,
        }}
        onClick={() => setFlipped(v => !v)}
        onPan={(e, info) =>
          setAngle(
            Math.max(-9, Math.min(9, info.offset.x / 12))
          )
        }
      >

        {/* FRONT SIDE */}
        <div className="id-face id-front">

          <div className="id-heading">
            A DREAM IN THE MAKING
          </div>

          <div className="id-content">

            <div className="blur-photo">
              <div className="blur-head" />
              <div className="blur-shoulders" />
            </div>

            <div className="id-details">
              <div className="hindi-name">
                ऋषिका यादव
              </div>

              <strong>RISHIKA YADAV</strong>

              <b className="ias">IAS</b>

              <span>ID NO: FEB1331</span>
            </div>

          </div>

          <div className="dream-stamp">
            DREAM EDITION · FICTIONAL KEEPSAKE
          </div>

        </div>

        {/* BACK SIDE */}
        <div className="id-face id-back">

          <div className="back-stars">✦ ✧ ✦</div>

          <h3>A dream worth chasing.</h3>

          <p>
            One day, may this dream become your reality.
          </p>

          <p>
            May you wear your dreams with confidence,
            serve with kindness and make everyone who
            believes in you proud.
          </p>

          <p>
            Until then, keep working, keep dreaming
            and never give up.
          </p>

          <p>Your journey is just beginning.</p>

          <strong>
            Happy 21st Birthday, Madam Ji. ❤️
          </strong>

          <small>
            DREAM BIG. WORK HARD. SERVE WITH KINDNESS.
          </small>

        </div>

        <div className="plastic-glare" />

      </motion.div>

      <p className="flip-hint">
        Tap the card to turn it around 👀
      </p>

      {flipped && (
        <p className="card-extra">
          Today, it's just a little birthday surprise.
          But who knows… someday, maybe this dream will
          have your real name on it. I'll be genuinely
          happy to see you achieve everything you've ever
          dreamed of. Keep that dream alive, Madam Ji. 🥹💛
        </p>
      )}

    </div>
  );
}

export default function App() {
  const book = useRef<any>(null);

  const [opened, setOpened] = useState(false);
  const [page, setPage] = useState(0);
  const [surprise, setSurprise] = useState(false);
  const [showCard, setShowCard] = useState(false);
  const [done, setDone] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [musicOn, setMusicOn] = useState(false);
  const [muted, setMuted] = useState(false);

  const audio = useRef<HTMLAudioElement>(null);

  const flipNext = () => book.current?.pageFlip()?.flipNext();
  const flipPrev = () => book.current?.pageFlip()?.flipPrev();

  const fullscreen = () => {
    const el = document.getElementById("book-shell");

    if (!document.fullscreenElement) {
      el?.requestFullscreen?.();
    } else {
      document.exitFullscreen?.();
    }
  };

  const toggleMusic = async () => {
    if (!audio.current) return;

    if (musicOn) {
      audio.current.pause();
      setMusicOn(false);
    } else {
      try {
        await audio.current.play();
        setMusicOn(true);
      } catch {
        setMusicOn(false);
        alert(
          "Add your own audio file as public/music.mp3 to enable the music player."
        );
      }
    }
  };

  const handlePage = (e: any) => {
    const n = e.data;
    setPage(n);

    if (n === 20) {
      setSurprise(true);
    }
  };

  return (
    <main className="app">
      <audio ref={audio} src="/music.mp3" loop />

      {!opened ? (
        <section className="cover-scene">
          <div className="desk-grain" />

          <div className="cover-book" onClick={() => setOpened(true)}>
            <div className="book-pages-edge" />
            <div className="book-spine" />

            <div className="cover-face">
              <span className="cover-kicker">A LITTLE GIFT FOR YOU</span>
              <h1>
                21 Little
                <br />
                Chapters of You
              </h1>
              <div className="cover-flower">✿</div>
              <p>
                A little book of memories,
                <br />
                madness and everything in between.
              </p>
              <small>Made with love for Madam Ji ❤️</small>
            </div>
          </div>

          <button
            className="open-button"
            onClick={() => setOpened(true)}
          >
            <BookOpen size={18} /> Open Your Scrapbook
          </button>

          <div className="desk-note">
            a little something, made just for you
          </div>
        </section>
      ) : (
        <section className="reader">
          <header className="reader-header">
            <div>
              <span className="mini-heart">♥</span>
              <b>21 Little Chapters of You</b>
            </div>

            <div className="header-actions">
              <button
                title="Zoom out"
                onClick={() => setZoom((z) => Math.max(0.75, z - 0.1))}
              >
                <ZoomOut size={17} />
              </button>

              <span>{Math.round(zoom * 100)}%</span>

              <button
                title="Zoom in"
                onClick={() => setZoom((z) => Math.min(1.4, z + 0.1))}
              >
                <ZoomIn size={17} />
              </button>

              <button title="Fullscreen" onClick={fullscreen}>
                <Maximize2 size={17} />
              </button>

              <button title="Music" onClick={toggleMusic}>
                <Music2 size={17} />
              </button>

              <button
                title="Mute"
                onClick={() => {
                  if (audio.current) {
                    audio.current.muted = !muted;
                    setMuted(!muted);
                  }
                }}
              >
                {muted ? <VolumeX size={17} /> : <Volume2 size={17} />}
              </button>
            </div>
          </header>

          <div
            id="book-shell"
            className="book-shell"
            style={{ transform: `scale(${zoom})` }}
          >
            <HTMLFlipBook
              ref={book}
              width={430}
              height={590}
              size="stretch"
              minWidth={280}
              maxWidth={550}
              minHeight={390}
              maxHeight={760}
              showCover={true}
              mobileScrollSupport={true}
              usePortrait={true}
              startZIndex={0}
              clickEventForward={true}
              useMouseEvents={true}
              swipeDistance={30}
              drawShadow={true}
              flippingTime={950}
              onFlip={handlePage}
              className="flip-book"
              style={{}}
              startPage={0}
              autoSize={true}
              maxShadowOpacity={0.32}
              showPageCorners={true}
              disableFlipByClick={false}
            >
              {pages.map((p, i) => (
                <div className="page-wrap" key={i}>
                  <ScrapPage page={p} index={i} />
                </div>
              ))}
            </HTMLFlipBook>
          </div>

          <div className="reader-controls">
            <button onClick={flipPrev} disabled={page === 0}>
              <ChevronLeft /> Previous
            </button>

            <span>{page + 1} / 21</span>

            <button onClick={flipNext} disabled={page === 20}>
              Next <ChevronRight />
            </button>
          </div>

          {surprise && page === 20 && !done && (
            <motion.div
              className="surprise-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              {!showCard ? (
                <div className="surprise-note">
                  <div className="envelope">✉</div>
                  <span className="eyebrow">
                    P.S. THERE'S ONE MORE THING
                  </span>

                  <h2>Wait, Madam Ji… 👀</h2>

                  <p>
                    Before you close this little book, I have one last surprise
                    for you.
                    <br />
                    But are you really sure you want to see it?
                  </p>

                  <div className="surprise-actions">
                    <button onClick={() => setShowCard(true)}>
                      YES! SHOW ME 😭❤️
                    </button>

                    <button
                      className="soft-button"
                      onClick={() => setShowCard(true)}
                    >
                      I'm a little scared 😂
                    </button>
                  </div>
                </div>
              ) : (
                <div className="reveal-panel">
                  <button
                    className="close-surprise"
                    onClick={() => setDone(true)}
                  >
                    <X />
                  </button>

                  <span className="eyebrow">
                    A LITTLE DREAM, JUST FOR YOU
                  </span>

                  <h2>One day, Madam Ji… 💛</h2>

                  <DreamCard />

                  <button
                    className="finish-button"
                    onClick={() => setDone(true)}
                  >
                    Continue to the final wish <ChevronRight size={16} />
                  </button>
                </div>
              )}
            </motion.div>
)}
          {done && (
  <motion.div
    initial={{ opacity: 0, scale: 0.95 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ duration: 0.8 }}
    style={{
      position: "fixed",
      inset: 0,
      zIndex: 9999,
      background: "linear-gradient(135deg, #f7e4bd, #fff5dc)",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      textAlign: "center",
      padding: "30px 20px",
      color: "#654321",
      overflowY: "auto",
    }}
  >
    <div style={{ fontSize: 45 }}>💛🌻</div>

    <p style={{ letterSpacing: "4px", fontSize: 11 }}>
      A NEW CHAPTER BEGINS
    </p>

    <h1 style={{ fontSize: "clamp(30px, 6vw, 55px)" }}>
      Happy Birthday,
      <br />
      Madam Ji! ❤️
    </h1>

    <p style={{
      maxWidth: 550,
      fontSize: 19,
      lineHeight: 1.9,
      fontStyle: "italic"
    }}>
      That's 21 pages… but there are still so many
      stories waiting to be written. ❤️
      <br /><br />
      May your 21st year bring you happiness,
      beautiful memories, exciting adventures,
      and every dream your heart is chasing.
      <br /><br />
      Keep shining, keep exploring, and never
      stop believing in yourself.
      <br /><br />
      With lots of love,
      <br />
      Your PA ❤️
    </p>

    <button
      onClick={() => {
        setDone(false);
        setSurprise(false);
        setShowCard(false);
        setOpened(false);
        setPage(0);
      }}
      style={{
        marginTop: 25,
        padding: "16px 28px",
        border: "none",
        borderRadius: 35,
        background: "#79552f",
        color: "white",
        fontSize: 16,
        cursor: "pointer",
      }}
    >
      Read Our Scrapbook Again ↻
    </button>
  </motion.div>
)}
        </section>
      )}
    </main>
  );
}
