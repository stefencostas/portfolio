import { useEffect, useRef, useState } from "react";

const SECTIONS = ["home", "about", "projects", "contact"];

export default function Navbar() {
  const [active, setActive] = useState("home");
  const refs = useRef({});
  const [indicator, setIndicator] = useState({ left: 0, width: 0 });

  // Scroll spy + URL sync
  useEffect(() => {
    const onScroll = () => {
      let current = "home";

      for (const id of SECTIONS) {
        const el = document.getElementById(id);
        if (!el) continue;

        if (window.scrollY >= el.offsetTop - 140) {
          current = id;
        }
      }

      setActive(current);
      window.history.replaceState(null, "", `#${current}`);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // indicator
  useEffect(() => {
    const el = refs.current[active];
    if (!el) return;

    setIndicator({
      left: el.offsetLeft,
      width: el.offsetWidth,
    });
  }, [active]);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 border-b border-white/5 bg-black/60 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
        {/* BRAND */}
        <div className="text-sm font-semibold text-white tracking-wide">
          stefen<span className="text-purple-400">.dev</span>
        </div>

        {/* LINKS */}
        <div className="relative flex items-center gap-8 text-sm text-white/60">
          {/* indicator */}
          <span
            className="absolute bottom-0 h-[2px] bg-purple-500 transition-all duration-300"
            style={{
              left: indicator.left,
              width: indicator.width,
            }}
          />

          {SECTIONS.map((id) => (
            <button
              key={id}
              ref={(el) => (refs.current[id] = el)}
              onClick={() => {
                document.getElementById(id)?.scrollIntoView({
                  behavior: "smooth",
                });

                window.history.pushState(null, "", `#${id}`);

                // 🔥 restart hero typing ONLY when home is clicked
                if (id === "home") {
                  window.dispatchEvent(new Event("hero-restart"));
                }
              }}
              className={`
                relative pb-3 capitalize text-xs tracking-[0.15em] transition
                ${
                  active === id
                    ? "text-white"
                    : "text-white/40 hover:text-white/80"
                }
              `}
            >
              {id}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}
