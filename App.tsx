import React from "react";
import { motion } from "framer-motion";

export default function RomanticMemoryWebsite() {
  const [openLetter, setOpenLetter] = React.useState(false);
  const [unlocked, setUnlocked] = React.useState(false);
  const [password, setPassword] = React.useState("");

  React.useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      const cursor = document.getElementById("custom-heart-cursor");

      if (cursor) {
        cursor.style.left = `${e.clientX}px`;
        cursor.style.top = `${e.clientY}px`;
      }
    };

    window.addEventListener("mousemove", handleMove);

    return () => {
      window.removeEventListener("mousemove", handleMove);
    };
  }, []);

  const unlockSite = () => {
    if (password === "2225") {
      setUnlocked(true);
      navigator.vibrate?.(200);
    } else {
      alert("Wrong date 💔");
    }
  };

  const memories = [
    {
      title: "The First Conversation",
      date: "28 Feb 2025",
      text: "I still remember how normal that day felt until you became part of it.",
    },
    {
      title: "Late Night Talks",
      date: "19 April 2026",
      text: "Somehow every conversation with you became the best part of my day.",
    },
    {
      title: "Late Night Movie",
      date: "14 March 2026",
      text: "Watching your favorite show together became one of my favorite memories.",
    },
  ];

  const reasons = [
    "You make simple moments feel beautiful.",
    "You calm my mind without even trying.",
    "You make me look forward to tomorrow.",
    "Your smile stays in my head for hours.",
    "You became my comfort person.",
    "You are genuinely special to me.",
  ];

  const letter = `
There are many things I still don't know how to explain properly.

But somehow, meeting you changed the way my days feel.
And I start enjoying my life and i change because of you thanks for that.
Even small conversations with you became memories I replay in my head.

I don't think this website can fully explain how important you are to me,
but I hope it shows at least a small part of it.

You brought comfort, happiness, excitement, and peace into my life in a way I never expected.
You explain things to me in a way nobody else can.
It feels warm, comforting, and safe.

I know I made mistakes.
I do things that i should never do and thats the things that you hate most.
I am truly sorry for that.

I promise you I will become better.
And I promise you that you will never feel insecure for that thing again.

Sorry, Namu.

I just want more moments with you.
More conversations.
More random laughs.
More memories.

Thank you for staying.

— Yours
`;

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-black text-white selection:bg-pink-400 selection:text-black">
      <div
        id="custom-heart-cursor"
        className="pointer-events-none fixed z-[999] hidden h-6 w-6 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-pink-400/40 blur-[1px] md:flex"
      >
        ❤
      </div>

      {!unlocked && (
        <div className="fixed inset-0 z-[1000] flex items-center justify-center bg-black px-6 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-md rounded-[2rem] border border-pink-400/20 bg-white/5 p-8 backdrop-blur-xl"
          >
            <div className="mb-6 text-6xl">🌌</div>

            <h1 className="text-4xl font-bold text-pink-300">
              Enter Our Date
            </h1>

            <p className="mt-4 text-zinc-400">
              Enter the special date to unlock the website.
            </p>

            <input
              type="password"
              placeholder="DDMMYY"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-8 w-full rounded-2xl border border-pink-400/20 bg-white/5 p-4 text-center text-lg outline-none"
            />

            <button
              onClick={unlockSite}
              className="mt-5 w-full rounded-2xl bg-pink-400 py-4 font-semibold text-black transition hover:scale-105"
            >
              Unlock 💖
            </button>
          </motion.div>
        </div>
      )}

      {unlocked && (
        <>
          <audio autoPlay loop>
            <source
              src="https://files.freemusicarchive.org/storage-freemusicarchive-org/music/no_curator/Komiku/Its_time_for_adventure__/Komiku_-_12_-_Friends.mp3"
              type="audio/mpeg"
            />
          </audio>

          <div className="fixed inset-0 -z-20 bg-[radial-gradient(circle_at_top,_rgba(255,192,203,0.15),transparent_40%),linear-gradient(to_bottom,#000000,#05010a,#120018)]" />

          <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
            {[...Array(70)].map((_, i) => (
              <div
                key={i}
                className="absolute rounded-full bg-white"
                style={{
                  width: `${Math.random() * 3}px`,
                  height: `${Math.random() * 3}px`,
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  opacity: Math.random(),
                }}
              />
            ))}
          </div>

          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            {[...Array(12)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ y: "100vh", opacity: 0 }}
                animate={{ y: "-10vh", opacity: [0, 1, 0] }}
                transition={{
                  duration: 10 + i,
                  repeat: Infinity,
                  delay: i * 0.4,
                }}
                className="absolute text-pink-300/30"
                style={{
                  left: `${Math.random() * 100}%`,
                  fontSize: `${16 + Math.random() * 20}px`,
                }}
              >
                ❤
              </motion.div>
            ))}
          </div>

          <motion.section
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="flex min-h-screen flex-col items-center justify-center px-5 text-center"
          >
            <p className="mb-4 text-sm uppercase tracking-[0.3em] text-pink-300">
              For Someone Special
            </p>

            <h1 className="max-w-4xl text-4xl font-bold leading-tight sm:text-6xl md:text-7xl">
              You quietly became my
              <span className="block text-pink-400">favorite person.</span>
            </h1>

            <p className="mt-8 max-w-2xl text-base leading-8 text-zinc-300 sm:text-lg">
              This little website is just a collection of memories, feelings,
              and things I never properly said.
            </p>

            <a
              href="#memories"
              className="mt-10 rounded-full border border-pink-400 px-8 py-3 text-sm transition-all duration-300 hover:bg-pink-400 hover:text-black"
            >
              Open Our Story
            </a>
          </motion.section>

          <section id="memories" className="mx-auto max-w-6xl px-6 py-20">
            <div className="mb-16 text-center">
              <p className="text-sm uppercase tracking-[0.3em] text-pink-300">
                Memories
              </p>

              <h2 className="mt-4 text-4xl font-bold md:text-5xl">
                Moments I Still Replay
              </h2>
            </div>

            <div className="grid gap-8 md:grid-cols-3">
              {memories.map((memory, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.2 }}
                  whileHover={{ scale: 1.05 }}
                  className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-xl shadow-pink-500/10 backdrop-blur-lg"
                >
                  <p className="text-sm text-pink-300">{memory.date}</p>

                  <h3 className="mt-3 text-2xl font-semibold">
                    {memory.title}
                  </h3>

                  <p className="mt-4 leading-8 text-zinc-300">
                    {memory.text}
                  </p>
                </motion.div>
              ))}
            </div>
          </section>

          <section className="mx-auto flex min-h-screen max-w-5xl items-center justify-center px-6 py-24">
            {!openLetter ? (
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                whileHover={{ scale: 1.03 }}
                onClick={() => setOpenLetter(true)}
                className="relative cursor-pointer"
              >
                <div className="absolute inset-0 rounded-[2rem] bg-pink-500/20 blur-3xl" />

                <div className="relative flex h-[240px] w-[300px] sm:h-[260px] sm:w-[340px] flex-col items-center justify-center rounded-[2rem] border border-pink-300/30 bg-gradient-to-br from-[#f8e7d4] to-[#f1dcc2] shadow-2xl transition-transform duration-300 active:scale-95">
                  <div className="z-10 text-center">
                    <div className="text-6xl">💌</div>

                    <h2 className="mt-5 font-serif text-3xl text-[#5c4033]">
                      Open Letter
                    </h2>

                    <p className="mt-3 text-sm uppercase tracking-[0.3em] text-[#7a5c4d]">
                      Tap to Open
                    </p>
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                initial={{ rotateX: -90, opacity: 0 }}
                animate={{ rotateX: 0, opacity: 1 }}
                transition={{ duration: 1 }}
                className="relative w-full"
              >
                <div className="absolute inset-0 rounded-[2rem] bg-pink-500/10 blur-3xl" />

                <div className="relative overflow-hidden rounded-[2rem] border border-[#e8d9c5]/30 bg-[#f8f1e7] p-6 text-[#3b2f2f] shadow-2xl sm:p-8 md:p-14">
                  <div className="absolute left-0 top-0 h-full w-full opacity-20 bg-[url('https://www.transparenttextures.com/patterns/aged-paper.png')]" />

                  <div className="relative z-10">
                    <p className="text-sm uppercase tracking-[0.3em] text-[#8b5e5e]">
                      A Letter For You
                    </p>

                    <h2 className="mt-4 font-serif text-4xl md:text-5xl">
                      Things I Wanted To Say
                    </h2>

                    <div className="mt-10 whitespace-pre-line font-serif text-lg leading-[2.3rem] tracking-wide text-[#4a3b3b] sm:text-xl sm:leading-[2.8rem]">
                      {letter}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </section>

          <footer className="pb-10 text-center text-sm text-zinc-500">
            Made with love.
          </footer>
        </>
      )}
    </div>
  );
}
