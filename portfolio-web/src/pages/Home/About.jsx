export default function About() {
  return (
    <section className="px-6 py-28 relative">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold">About me</h2>

        <p className="mt-8 text-gray-400 text-lg leading-relaxed max-w-3xl">
          I focus on building full-stack applications with clean architecture,
          scalable backend design, and modern UI systems. I care more about
          structure and maintainability than shortcuts or hacks.
        </p>

        <div className="mt-14 grid md:grid-cols-3 gap-10">
          <div>
            <h3 className="font-semibold text-white">Frontend</h3>
            <p className="text-gray-400 text-sm mt-2">
              React, UI systems, Tailwind, component architecture
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-white">Backend</h3>
            <p className="text-gray-400 text-sm mt-2">
              Node.js, Express, REST APIs, authentication
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-white">Systems</h3>
            <p className="text-gray-400 text-sm mt-2">
              Automation tools, SharePoint apps, workflow systems
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
