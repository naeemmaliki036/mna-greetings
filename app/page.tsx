"use client";

import { useEffect, useState } from "react";

const greetings = [
  { text: "Hello! 👋", lang: "English" },
  { text: "Hola! 🌮", lang: "Spanish" },
  { text: "Bonjour! 🥐", lang: "French" },
  { text: "مرحبا بك! 🌙", lang: "Arabic - Welcome" },
  { text: "السلام عليكم! ☪️", lang: "Arabic - Peace be upon you" },
  { text: "أهلا وسهلا! 🎭", lang: "Arabic - Ahlan wa Sahlan" },
  { text: "تحياتي! 🌟", lang: "Arabic - My greetings" },
  { text: "Ciao! 🍕", lang: "Italian" },
  { text: "Konnichiwa! こんにちは 🗾", lang: "Japanese" },
  { text: "Namaste! 🙏", lang: "Hindi" },
  { text: "Hallo! 🥨", lang: "German" },
  { text: "Olá! 🎉", lang: "Portuguese" },
  { text: "Annyeong! 안녕 🌸", lang: "Korean" },
  { text: "Ni Hao! 你好 🐉", lang: "Chinese" },
  { text: "Привет! 🪆", lang: "Russian" },
];

const colors = [
  "from-purple-500 to-indigo-600",
  "from-pink-500 to-rose-600",
  "from-orange-400 to-red-500",
  "from-teal-400 to-cyan-600",
  "from-green-400 to-emerald-600",
  "from-blue-500 to-violet-600",
  "from-yellow-400 to-orange-500",
  "from-fuchsia-500 to-pink-600",
];

function getRandom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

export default function Home() {
  const [greeting, setGreeting] = useState(greetings[0]);
  const [color, setColor] = useState(colors[0]);
  const [curtainOpen, setCurtainOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setGreeting(getRandom(greetings));
    setColor(getRandom(colors));
  }, []);

  const revealGreeting = () => {
    if (curtainOpen) {
      setCurtainOpen(false);
      setTimeout(() => {
        setGreeting(getRandom(greetings));
        setColor(getRandom(colors));
        setCurtainOpen(true);
      }, 600);
    } else {
      setCurtainOpen(true);
    }
  };

  if (!mounted) return null;

  return (
    <main
      className={`min-h-screen bg-gradient-to-br ${color} flex flex-col items-center justify-center transition-all duration-700 overflow-hidden relative`}
    >
      {/* Curtains */}
      <div className="absolute inset-0 flex pointer-events-none">
        {/* Left curtain */}
        <div
          className={`w-1/2 h-full bg-gray-900/80 transition-transform duration-700 ease-in-out ${
            curtainOpen ? "-translate-x-full" : "translate-x-0"
          }`}
        />
        {/* Right curtain */}
        <div
          className={`w-1/2 h-full bg-gray-900/80 transition-transform duration-700 ease-in-out ${
            curtainOpen ? "translate-x-full" : "translate-x-0"
          }`}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center">
        <div
          className={`transition-all duration-500 ${
            curtainOpen ? "opacity-100 scale-100" : "opacity-0 scale-75"
          }`}
        >
          <p className="text-white/60 text-sm uppercase tracking-widest mb-4 font-medium">
            {greeting.lang}
          </p>
          <h1 className="text-6xl md:text-8xl font-bold text-white drop-shadow-lg mb-12">
            {greeting.text}
          </h1>
        </div>
      </div>

      {/* Button */}
      <button
        onClick={revealGreeting}
        className="relative z-20 mt-4 px-8 py-4 bg-white/20 hover:bg-white/30 active:scale-95 text-white font-semibold text-lg rounded-2xl backdrop-blur-sm border border-white/30 transition-all duration-200 shadow-lg cursor-pointer"
      >
        {curtainOpen ? "Next Greeting 🎭" : "Reveal Greeting 🎪"}
      </button>

      <p className="relative z-20 mt-8 text-white/40 text-xs">
        {greetings.length} languages · click the curtain
      </p>
    </main>
  );
}
