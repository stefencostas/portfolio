import { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(""); // success | error

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus("");

    try {
      const res = await fetch("http://localhost:5000/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (res.ok) {
        setStatus("success");
        setForm({ name: "", email: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }

    setLoading(false);
  };

  return (
    <section
      id="contact"
      className="min-h-screen px-6 py-24 flex items-center relative overflow-hidden"
    >
      {/* background glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-transparent to-blue-900/10 blur-3xl" />

      <div className="max-w-2xl mx-auto w-full relative z-10">
        {/* Header */}
        <div className="text-center mb-10">
          <h2 className="text-4xl font-bold">Let’s Work Together</h2>
          <p className="text-gray-400 mt-2 text-sm">
            Have an idea? Let’s build something great.
          </p>
        </div>

        {/* Card */}
        <div className="bg-white/5 border border-white/10 rounded-2xl p-8 backdrop-blur-xl shadow-xl">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Name */}
            <div className="relative">
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                required
                className="peer w-full px-4 pt-6 pb-2 bg-black/30 border border-white/10 rounded-lg outline-none focus:border-purple-500 transition"
              />
              <label className="absolute left-4 top-2 text-gray-400 text-xs transition-all peer-focus:text-purple-400">
                Your Name
              </label>
            </div>

            {/* Email */}
            <div className="relative">
              <input
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                required
                className="peer w-full px-4 pt-6 pb-2 bg-black/30 border border-white/10 rounded-lg outline-none focus:border-purple-500 transition"
              />
              <label className="absolute left-4 top-2 text-gray-400 text-xs">
                Email Address
              </label>
            </div>

            {/* Message */}
            <div className="relative">
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                required
                rows="5"
                className="peer w-full px-4 pt-6 pb-2 bg-black/30 border border-white/10 rounded-lg outline-none focus:border-purple-500 transition resize-none"
              />
              <label className="absolute left-4 top-2 text-gray-400 text-xs">
                Message
              </label>
            </div>

            {/* Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-lg bg-gradient-to-r from-purple-600 to-indigo-600 hover:opacity-90 transition font-medium disabled:opacity-50"
            >
              {loading ? "Sending..." : "Send Message"}
            </button>

            {/* Toast Status */}
            {status === "success" && (
              <div className="text-green-400 text-sm text-center animate-pulse">
                ✔ Message sent successfully
              </div>
            )}

            {status === "error" && (
              <div className="text-red-400 text-sm text-center animate-pulse">
                ✖ Something went wrong
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
