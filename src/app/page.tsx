import React from "react";

export default function Home() {
  const features = [
    { title: "Simple & Clean UI", description: "Navigate easily and manage tasks efficiently." },
    { title: "Priority Tasks", description: "Set priority to keep your focus on what matters." },
    { title: "Due Dates & Reminders", description: "Never miss deadlines with reminders." },
    { title: "Offline Storage", description: "All tasks are saved locally, no internet required." },
  ];

  const screenshots = [
    "/screenshots/screen1.jpg",
    "/screenshots/screen2.jpg",
  ];

  return (
    <div className="font-sans">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white py-32 text-center">
        <h1 className="text-5xl font-bold mb-4">EchoTodo</h1>
        <p className="text-xl mb-8">Focus. Ship. Repeat. The ultimate task manager app.</p>
        <div className="flex justify-center gap-4">
          <a
            href="#"
            className="bg-white text-purple-700 font-bold px-6 py-3 rounded-lg shadow-lg hover:bg-gray-100 transition"
          >
            Download for Android
          </a>
          <a
            href="#"
            className="bg-white text-purple-700 font-bold px-6 py-3 rounded-lg shadow-lg hover:bg-gray-100 transition"
          >
            Download for iOS
          </a>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 text-center max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold mb-12">Features</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {features.map((f) => (
            <div key={f.title} className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold mb-2">{f.title}</h3>
              <p className="text-gray-600">{f.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Screenshots Section */}
      <section className="py-20 bg-gray-50 text-center">
        <h2 className="text-3xl font-bold mb-12">App Screenshots</h2>
        <div className="flex flex-wrap justify-center gap-6">
          {screenshots.map((src, i) => (
            <img
              key={i}
              src={src}
              alt={`Screenshot ${i + 1}`}
              className="w-60 rounded-lg shadow-lg"
            />
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 bg-gray-800 text-white text-center">
        <p>&copy; {new Date().getFullYear()} EchoTodo. All rights reserved.</p>
        <p className="mt-2 text-gray-400">Follow us on social media for updates!</p>
      </footer>

      {/* Tailwind CDN */}
      <link
        href="https://cdn.jsdelivr.net/npm/tailwindcss@3.3.2/dist/tailwind.min.css"
        rel="stylesheet"
      />
    </div>
  );
}
