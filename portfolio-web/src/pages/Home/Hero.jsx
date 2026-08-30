import { useEffect, useState, useRef } from "react";
import { Briefcase, Mail } from "lucide-react";

export default function Hero() {
  const [loaded, setLoaded] = useState(false);

  const fullText = "calable systems";
  const [typedText, setTypedText] = useState("");

  const intervalRef = useRef(null);

  // page load animation
  useEffect(() => {
    const timeout = setTimeout(() => setLoaded(true), 50);
    return () => clearTimeout(timeout);
  }, []);

  // typing function (safe restart)
  const startTyping = () => {
    setTypedText("");

    let i = 0;

    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }

    intervalRef.current = setInterval(() => {
      i++;
      setTypedText(fullText.slice(0, i));

      if (i >= fullText.length) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    }, 90);
  };

  // initial typing (safe, no eslint issue)
  useEffect(() => {
    const id = requestAnimationFrame(() => {
      startTyping();
    });

    return () => {
      cancelAnimationFrame(id);
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  // restart typing from navbar
  useEffect(() => {
    const restart = () => startTyping();

    window.addEventListener("hero-restart", restart);

    return () => {
      window.removeEventListener("hero-restart", restart);
    };
  }, []);

  const visible = loaded;

  return (
    <section
      id="home"
      className="min-h-screen flex items-center px-6 relative overflow-hidden scroll-mt-24"
    >
      {/* BACKGROUND */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[750px] h-[750px] bg-purple-600/20 blur-[140px]" />
        <div className="absolute bottom-[-220px] right-[-200px] w-[650px] h-[650px] bg-blue-600/10 blur-[140px]" />
        <div className="absolute inset-0 bg-grid-white/[0.03]" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60" />
      </div>

      {/* GRID */}
      <div className="relative max-w-6xl mx-auto w-full grid md:grid-cols-2 gap-12 items-start">
        {/* LEFT */}
        <div
          className={`transition-all duration-700 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <p className="text-xs tracking-[0.35em] uppercase text-white/40">
            Associate Software Engineer
          </p>

          <h1 className="mt-5 text-5xl md:text-6xl font-bold leading-[1.15] text-white">
            <span className="block">I build</span>

            <span className="block text-4xl sm:text-5xl md:text-6xl font-bold leading-[1.05] text-transparent bg-clip-text bg-gradient-to-b from-white via-purple-300 to-purple-500">
              s<span className="inline-block">{typedText}</span>
            </span>

            <span className="block">that feel fast.</span>
          </h1>

          <p className="mt-8 text-white/60 text-base md:text-lg leading-relaxed max-w-xl">
            I design and build full-stack applications using React and Node.js,
            focused on performance, clean architecture, and real-world
            usability.
          </p>

          {/* CTA */}
          <div className="mt-10 flex gap-5">
            <a
              href="#projects"
              className="flex items-center gap-2 px-6 py-3 rounded-xl bg-purple-900 text-white font-medium hover:bg-purple-950 transition"
            >
              View Work <Briefcase size={16} />
            </a>

            <a
              href="#contact"
              className="flex items-center gap-2 px-6 py-3 rounded-xl border border-white/15 text-white"
            >
              Contact <Mail size={16} />
            </a>
          </div>
        </div>

        {/* RIGHT */}
        <div
          className={`flex justify-center md:justify-end transition-all duration-700 ease-out delay-150 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <div className="relative mt-6 md:mt-0">
            <div className="absolute inset-0 bg-purple-500/10 blur-3xl" />

            <div className="relative w-[320px] h-[320px] md:w-[420px] md:h-[420px]">
              {/* BORDER HEX */}
              <div
                className="absolute inset-0 bg-white/60"
                style={{
                  clipPath:
                    "polygon(25% 6%, 75% 6%, 100% 50%, 75% 94%, 25% 94%, 0% 50%)",
                }}
              />

              {/* IMAGE HEX */}
              <div
                className="absolute inset-[2px] overflow-hidden"
                style={{
                  clipPath:
                    "polygon(25% 6%, 75% 6%, 100% 50%, 75% 94%, 25% 94%, 0% 50%)",
                }}
              >
                <img
                  src="/profile.png"
                  alt="Profile"
                  className="w-full h-full object-cover"
                />

                <div className="absolute inset-0 bg-gradient-to-b from-white/0 via-transparent to-black/20" />
                <div className="absolute inset-x-0 top-0 h-[1px] bg-white/10" />
              </div>
            </div>
          </div>
        </div>

        {/* DIVIDER */}
        <div className="md:col-span-2 mt-8">
          <div className="h-px w-full bg-white/20" />
        </div>

        {/* TECH */}
        <div className="md:col-span-2 flex flex-wrap gap-3 mt-4 text-sm md:text-base text-white/70">
          {[
            "React",
            "Node.js",
            "REST APIs",
            "Firebase",
            "Power Apps",
            "Power Automate",
          ].map((item) => (
            <span
              key={item}
              className="px-4 py-2 rounded-full bg-white/5 border border-white/10 hover:border-purple-400/30 transition"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
