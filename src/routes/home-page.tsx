import React from 'react';
import img3 from '../img3.jpg';
import img4 from '../img4.png';
import { useNavigate } from 'react-router-dom';

const categories = ['Jobs', 'Real Estate', 'Doctors', 'Govt. Services', 'Events', 'Wellness'];
const businesses = [
  { id: 1, name: 'Mindful Market', type: 'Organic Grocery & Daily Essentials', rating: '4.9' },
  { id: 2, name: 'Serenity Studio', type: 'Yoga, Breathwork & Meditation', rating: '4.8' },
  { id: 3, name: 'Green Nest Café', type: 'Farm-to-table Café & Bakery', rating: '4.7' },
  { id: 4, name: 'Healing Hands Clinic', type: 'Wellness & Holistic Care', rating: '4.9' },
  { id: 5, name: 'Lotus Learning Hub', type: 'Education & Skill Programs', rating: '4.8' },
  { id: 6, name: 'Bhutan Craft House', type: 'Local Handmade & Artisan Goods', rating: '4.9' },
];

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen w-full bg-[#f7f3e8] text-[#3a2e26]">
      <header className="fixed top-0 left-0 z-50 w-full border-b border-white/40 bg-white/70 shadow-md backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3">
          <nav className="flex items-center gap-6 text-base font-medium md:text-lg">
            <a href="#" className="transition hover:text-green-700">
              Home
            </a>
            <a href="#" className="transition hover:text-green-700">
              Businesses
            </a>
            <a href="#" className="transition hover:text-green-700">
              Services
            </a>
            <a href="#" className="transition hover:text-green-700">
              Events
            </a>
            <a href="#" className="transition hover:text-green-700">
              Map
            </a>
            <button aria-label="Search" className="transition hover:text-green-700">
              <svg
                className="h-6 w-6 text-gray-700"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeWidth="2" d="M21 21l-4.35-4.35M10 18a8 8 0 100-16 8 8 0 000 16z" />
              </svg>
            </button>
          </nav>

          <div className="flex items-center gap-3">
            <button
              className="rounded-lg border border-green-700 px-4 py-2 font-semibold text-green-700 transition hover:bg-green-50"
              onClick={() => navigate('/login')}
            >
              Login
            </button>
            <button className="rounded-lg bg-green-700 px-4 py-2 font-semibold text-white transition hover:bg-green-800">
              + List Business
            </button>
          </div>
        </div>
      </header>

      <section
        className="relative flex h-[650px] w-full items-center bg-cover bg-center"
        style={{ backgroundImage: `url(${img3})` }}
      >
        <div className="absolute inset-0 bg-black/35" />
        <div className="relative mx-auto max-w-7xl px-6">
          <p className="mb-4 inline-flex rounded-full bg-white/20 px-4 py-1 text-sm font-medium text-white backdrop-blur">
            Welcome to Bhutan’s most mindful local directory
          </p>
          <h1 className="text-5xl font-bold text-white drop-shadow-lg md:text-6xl">
            Gelephu Mindfulness <br />
            <span className="text-yellow-300">City Directory</span>
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-white/95 drop-shadow-lg md:text-xl">
            Discover trusted businesses, wellness spaces, and eco-conscious services in one
            beautiful, easy-to-use place.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <button className="rounded-lg bg-green-700 px-6 py-3 text-lg font-semibold text-white transition hover:bg-green-800">
              Explore Now
            </button>
            <button className="rounded-lg border border-white/80 bg-white/10 px-6 py-3 text-lg font-semibold text-white backdrop-blur transition hover:bg-white/20">
              Browse Categories
            </button>
          </div>
        </div>
      </section>

      <section className="w-full py-14 text-center">
        <h2 className="mb-6 text-3xl font-bold">Nearby Shops and Services</h2>
        <div className="mx-auto flex max-w-5xl flex-wrap justify-center gap-4 px-4">
          {categories.map((item) => (
            <button
              key={item}
              className="rounded-lg bg-[#e9dcc2] px-6 py-3 font-semibold shadow transition hover:-translate-y-0.5 hover:bg-[#d7c6a7]"
            >
              {item}
            </button>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-6 py-4 text-center">
        <h2 className="mb-4 text-2xl font-bold">Find Services Near You</h2>
        <div className="flex overflow-hidden rounded-xl border border-gray-100 bg-white shadow-lg">
          <input
            type="text"
            placeholder="Search by keyword..."
            className="flex-1 px-4 py-3 text-lg outline-none"
          />
          <button className="bg-green-700 px-6 text-lg font-semibold text-white transition hover:bg-green-800">
            Search
          </button>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-10">
        <div className="h-80 w-full overflow-hidden rounded-2xl bg-gray-200 shadow-xl">
          <div
            className="h-full w-full bg-cover bg-center"
            style={{ backgroundImage: `url(${img4})` }}
          >
            <div className="flex h-full w-full items-center justify-center bg-black/25">
              <span className="rounded-full bg-white/20 px-5 py-2 text-2xl font-semibold text-white backdrop-blur">
                Interactive Map
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full bg-[#f0e7d8] py-14">
        <h2 className="mb-10 text-center text-3xl font-bold">Mindfulness Features</h2>
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-6 md:grid-cols-3">
          {[
            ['🌿', 'Eco-Friendly Badges', 'Identify green businesses and mindful workspaces.'],
            [
              '🧘',
              'Wellness Locator',
              'Find yoga centers, meditation halls, and wellness services.',
            ],
            ['🌱', 'Sustainability Score', 'Compare services based on eco-conscious practices.'],
          ].map(([icon, title, copy]) => (
            <div
              key={title}
              className="rounded-xl bg-white p-6 text-center shadow transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="mb-4 text-5xl">{icon}</div>
              <h3 className="mb-2 text-xl font-bold">{title}</h3>
              <p className="text-gray-700">{copy}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-14">
        <h2 className="mb-8 text-center text-3xl font-bold">Latest Listed Businesses</h2>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {businesses.map((business) => (
            <div
              key={business.id}
              className="rounded-xl bg-white p-5 shadow transition hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="mb-3 flex h-32 items-center justify-center rounded-lg bg-gray-100 text-4xl">
                🏪
              </div>
              <h3 className="text-lg font-bold">{business.name}</h3>
              <p className="text-sm text-gray-600">{business.type}</p>
              <div className="mt-3 flex justify-between text-sm">
                <span className="text-green-700">⭐ {business.rating}</span>
                <span className="text-gray-500">Mindfulness ✅</span>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-8 text-center">
          <button className="rounded-lg border-2 border-green-700 px-8 py-3 font-semibold text-green-700 transition hover:bg-green-700 hover:text-white">
            View All Businesses
          </button>
        </div>
      </section>

      <section className="bg-[#e9dcc2] py-14">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <h2 className="mb-6 text-3xl font-bold">What People Say</h2>
          <div className="rounded-xl bg-white p-8 shadow-lg">
            <p className="text-xl text-gray-700 italic">
              "This directory helped me find a local meditation center and support eco-friendly
              shops. Highly recommended!"
            </p>
            <p className="mt-4 font-semibold">— Nima, Gelephu Resident</p>
          </div>
        </div>
      </section>

      <footer className="py-8 text-center text-sm text-gray-600">
        <div className="mb-4 flex justify-center gap-6">
          <a href="#" className="hover:text-green-700">
            About
          </a>
          <a href="#" className="hover:text-green-700">
            Contact
          </a>
          <a href="#" className="hover:text-green-700">
            Privacy
          </a>
          <a href="#" className="hover:text-green-700">
            Terms
          </a>
        </div>
        © 2028 Gelephu Mindfulness City Directory. All rights reserved.
      </footer>
    </div>
  );
}
