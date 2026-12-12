
"use client";

import { useState } from "react";
import Button from "../components/Button";
import Badge from "../components/Badge";
import Card from "../components/Card";
import Modal from "../components/Modal";

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

  const features = [
    {
      icon: "📊",
      title: "Smart Analytics",
      description: "Track your business growth with powerful analytics.",
    },
    {
      icon: "🔒",
      title: "Secure Platform",
      description: "Keep your important information safe and secure.",
    },
    {
      icon: "⚡",
      title: "Fast Performance",
      description: "Enjoy a smooth and fast experience on every device.",
    },
  ];

  return (
    <main className="min-h-screen bg-white text-gray-900">

      {/* Navbar */}
      <header className="sticky top-0 z-40 bg-white border-b">
        <nav className="max-w-7xl mx-auto p-6 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-indigo-600">
            KodeBitX.
          </h1>

          <button
            className="md:hidden text-2xl"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            ☰
          </button>

          <div className={`${menuOpen ? "flex" : "hidden"} absolute top-full left-0 w-full bg-white p-6 flex-col gap-5 md:static md:flex md:flex-row md:items-center md:w-auto md:p-0`}>
            <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
            <a href="#features" onClick={() => setMenuOpen(false)}>Features</a>
            <a href="#pricing" onClick={() => setMenuOpen(false)}>Pricing</a>
            <Button onClick={() => setModalOpen(true)}>
              Get Started
            </Button>
          </div>
        </nav>
      </header>

      {/* Hero */}
      <section id="home" className="bg-indigo-50 py-28 px-6 text-center">
        <Badge>Welcome to KodeBitX</Badge>

        <h2 className="text-4xl md:text-6xl font-bold mt-8">
          Build Smarter.
          <span className="block text-indigo-600">Grow Faster.</span>
        </h2>

        <p className="text-gray-600 mt-6 max-w-xl mx-auto">
          Manage your business and improve productivity with
          our simple and powerful SaaS platform.
        </p>

        <div className="mt-8">
          <Button onClick={() => setModalOpen(true)}>
            Start Free Trial →
          </Button>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24 px-6">
        <h2 className="text-3xl font-bold text-center">
          Our Features
        </h2>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto mt-12">
          {features.map((feature) => (
            <Card
              key={feature.title}
              title={`${feature.icon} ${feature.title}`}
              description={feature.description}
            />
          ))}
        </div>
      </section>

      {/* UI Showcase */}
      <section className="bg-gray-50 py-20 px-6 text-center">
        <h2 className="text-3xl font-bold">
          Reusable UI Components
        </h2>

        <div className="flex flex-wrap justify-center gap-5 mt-10">
          <Button onClick={() => setModalOpen(true)}>
            Primary Button
          </Button>

          <Badge>Success</Badge>
          <Badge>New</Badge>
          <Badge>Popular</Badge>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-24 px-6 text-center">
        <h2 className="text-3xl font-bold">Simple Pricing</h2>

        <div className="max-w-sm mx-auto mt-10">
          <Card
            title="Basic Plan"
            description="Free plan for beginners. Includes basic analytics, secure access and responsive design."
          />

          <div className="mt-6">
            <Button onClick={() => setModalOpen(true)}>
              Choose Plan
            </Button>
          </div>
        </div>
      </section>

      {/* Modal */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
      >
        <div className="text-center">
          <div className="text-5xl">🎉</div>
          <h2 className="text-2xl font-bold mt-5">
            Welcome to KodeBitX!
          </h2>
          <p className="text-gray-600 mt-4">
            Thank you for exploring our platform.
            Your journey starts here!
          </p>
        </div>
      </Modal>

      {/* Footer */}
      <footer className="bg-gray-950 text-white text-center py-10">
        <h2 className="text-2xl font-bold text-indigo-400">
          KodeBitX.
        </h2>
        <p className="text-gray-400 mt-3">
          Building smarter digital experiences.
        </p>
        <p className="text-gray-500 text-sm mt-4">
          © 2026 KodeBitX. All rights reserved.
        </p>
      </footer>

    </main>
  );
}
