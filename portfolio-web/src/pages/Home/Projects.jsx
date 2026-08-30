import { projects } from "../../data/projects";

export default function Projects() {
  return (
    <section className="px-6 py-28 relative">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold">Selected work</h2>

        <div className="mt-14 space-y-10">
          {projects.map((p, i) => (
            <div key={i} className="group border-b border-white/10 pb-8">
              <div className="flex justify-between items-start gap-6">
                <h3 className="text-xl font-semibold group-hover:text-purple-400 transition">
                  {p.title}
                </h3>

                <span className="text-xs text-gray-500">0{i + 1}</span>
              </div>

              <p className="mt-3 text-gray-400 text-sm leading-relaxed max-w-2xl">
                {p.description}
              </p>

              <div className="mt-4 flex flex-wrap gap-2 text-xs text-gray-500">
                {p.tech.map((t) => (
                  <span
                    key={t}
                    className="px-2 py-1 rounded-md bg-white/5 border border-white/10"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
