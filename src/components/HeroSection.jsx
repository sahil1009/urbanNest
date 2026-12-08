import React, { useState, useRef, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const promptSuggestions = [
  'luxury residence',
  'apartment renovation',
  'bespoke interiors',
];

const featuredWorks = [
  {
    id: 1,
    title: 'Altamount Road Residence',
    meta: 'South Mumbai • 3,400 sq.ft • 36 weeks',
    category: 'Luxury Residence',
    image:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=85',
  },
  {
    id: 2,
    title: 'Pali Hill Courtyard Villa',
    meta: 'Bandra West • 4,600 sq.ft • 48 weeks',
    category: 'Turnkey Architecture',
    image:
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1400&q=85',
  },
];

const disciplines = [
  {
    number: '01',
    title: 'Luxury Residences & Villas',
    detail:
      'Ground-up spatial reconfiguration, indoor-outdoor courtyards, and structural remodels engineered for Mumbai’s coastal climate.',
  },
  {
    number: '02',
    title: 'Heritage & Apartment Renovations',
    detail:
      'Sensitive restoration of South Mumbai heritage apartments alongside modern acoustic glazing, MEP upgrades, and open-plan living.',
  },
  {
    number: '03',
    title: 'Bespoke Millwork & Interiors',
    detail:
      'Custom Burma teak joinery, monolithic natural stone kitchens, and hand-troweled lime plaster crafted by in-house master artisans.',
  },
];

function HeroSection() {
  const [query, setQuery] = useState('');
  const pageRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Above-the-fold Hero Timeline
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.fromTo(
        '.hero-bg',
        { scale: 1.08 },
        { scale: 1, duration: 1.6, ease: 'power2.out' }
      )
        .from('.hero-kicker', { y: 18, opacity: 0, duration: 0.7 }, 0.25)
        .from('.hero-title', { y: 32, opacity: 0, duration: 0.9 }, 0.35)
        .from('.hero-prompt', { y: 24, opacity: 0, duration: 0.8 }, 0.5);

      // 2. Featured Works Scroll Reveal
      gsap.from('.home-work-card', {
        y: 36,
        opacity: 0,
        duration: 0.85,
        stagger: 0.16,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.home-works-section',
          start: 'top 80%',
        },
      });

      // 3. Disciplines Scroll Reveal
      gsap.from('.home-discipline-card', {
        y: 30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.14,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.home-disciplines-section',
          start: 'top 82%',
        },
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!query.trim()) return;
    navigate(`/projects?brief=${encodeURIComponent(query.trim())}`);
  };

  return (
    <div ref={pageRef} className="bg-[#F6F4F0] text-stone-900">
      {/* FULL-BLEED EDITORIAL HERO */}
      <section className="relative h-dvh w-full overflow-hidden bg-stone-900 font-sans text-white">
        <img
          src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=2200&q=85"
          alt="Luxury contemporary residential interior designed by UrbanNest"
          className="hero-bg absolute inset-0 h-full w-full object-cover object-center will-change-transform"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-black/35" />

        <div className="relative z-10 flex h-full flex-col justify-end px-6 py-7 md:px-12 md:py-11">
          <div className="flex flex-col justify-between gap-10 pb-2 lg:flex-row lg:items-end">
            {/* Left Editorial Headline */}
            <div className="max-w-2xl">
              <p className="hero-kicker mb-3 text-xs font-medium tracking-wide text-white/85 md:text-sm">
                Mumbai &bull; Architecture &amp; Interiors &bull; Bespoke Design
              </p>
              <h1 className="hero-title font-serif text-4xl leading-[1.06] font-semibold tracking-tight text-white sm:text-5xl md:text-6xl lg:text-[64px]">
                Thoughtfully designed spaces, timeless homes and interiors with purpose.
              </h1>
            </div>

            {/* Right Interactive Prompt */}
            <div className="hero-prompt w-full max-w-md lg:pb-1">
              <form onSubmit={handleSubmit} className="relative">
                <div className="flex items-center justify-between border-b border-white/80 pb-2.5">
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Describe your dream space"
                    className="w-full bg-transparent font-serif text-2xl font-medium text-white placeholder:text-white/90 focus:outline-none md:text-[28px]"
                  />
                  {query.trim() && (
                    <button
                      type="submit"
                      aria-label="Explore matching projects"
                      className="ml-2 cursor-pointer rounded-full bg-white/15 p-1.5 text-white backdrop-blur-xs transition hover:bg-white hover:text-stone-900"
                    >
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  )}
                </div>
              </form>

              <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-white/90">
                {promptSuggestions.map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => setQuery(tag)}
                    className="cursor-pointer border-b border-white/60 pb-0.5 transition-colors hover:border-white hover:text-white"
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: STUDIO PHILOSOPHY STATEMENT */}
      <section className="mx-auto max-w-7xl px-6 py-20 md:px-12 md:py-28">
        <div className="grid grid-cols-1 gap-8 border-b border-stone-300 pb-16 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="mb-3 text-xs font-medium tracking-[0.2em] uppercase text-stone-500">
              Architectural Practice &bull; Est. Mumbai
            </p>
            <h2 className="font-serif text-3xl leading-[1.12] font-semibold tracking-tight text-stone-900 sm:text-4xl md:text-5xl">
              We unite architectural rigor, structural engineering, and bespoke
              craftsmanship under a single roof.
            </h2>
          </div>

          <div className="lg:col-span-4 lg:text-right">
            <Link
              to="/studio"
              className="inline-flex items-center gap-1.5 border-b border-stone-900 pb-1 text-xs font-semibold tracking-wider uppercase text-stone-900 transition-opacity hover:opacity-65"
            >
              Explore Our Studio <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 3: SELECTED WORKS PREVIEW */}
      <section className="home-works-section mx-auto max-w-7xl px-6 pb-24 md:px-12 md:pb-32">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-medium tracking-[0.2em] uppercase text-stone-500">
              Featured Commissions
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-stone-900 md:text-4xl">
              Selected Residences
            </h2>
          </div>

          <Link
            to="/projects"
            className="inline-flex items-center gap-1.5 border-b border-stone-900 pb-1 text-xs font-semibold tracking-wider uppercase text-stone-900 transition-opacity hover:opacity-65"
          >
            View All Projects (04) <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
          {featuredWorks.map((work) => (
            <Link
              key={work.id}
              to="/projects"
              className="home-work-card group block"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-stone-200">
                <img
                  src={work.image}
                  alt={work.title}
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <span className="absolute top-4 left-4 bg-[#F6F4F0]/90 px-3 py-1 text-[11px] font-medium tracking-wider uppercase text-stone-800 backdrop-blur-xs">
                  {work.category}
                </span>
              </div>
              <p className="mt-4 text-xs font-medium text-stone-500">
                {work.meta}
              </p>
              <h3 className="mt-1 font-serif text-2xl font-semibold text-stone-900 transition-opacity group-hover:opacity-70 md:text-3xl">
                {work.title}
              </h3>
            </Link>
          ))}
        </div>
      </section>

      {/* SECTION 4: CORE DISCIPLINES */}
      <section className="home-disciplines-section border-y border-stone-300 bg-[#EFECE6] px-6 py-20 md:px-12 md:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12">
            <p className="text-xs font-medium tracking-[0.2em] uppercase text-stone-500">
              Capabilities
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-stone-900 md:text-4xl">
              End-to-end architectural delivery
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {disciplines.map((item) => (
              <div
                key={item.number}
                className="home-discipline-card border border-stone-300 bg-[#F6F4F0] p-8"
              >
                <span className="font-serif text-2xl font-semibold text-stone-400">
                  {item.number}
                </span>
                <h3 className="mt-4 font-serif text-2xl font-semibold text-stone-900">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-stone-600">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: EDITORIAL CONSULTATION CTA */}
      <section className="mx-auto max-w-7xl px-6 py-24 text-center md:px-12 md:py-32">
        <p className="text-xs font-medium tracking-[0.22em] uppercase text-stone-500">
          2026–2027 Commissions Open
        </p>
        <h2 className="mx-auto mt-3 max-w-2xl font-serif text-4xl leading-tight font-semibold text-stone-900 md:text-5xl">
          Planning a structural remodel or turnkey home in Mumbai?
        </h2>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link
            to="/enquire"
            className="inline-flex items-center gap-2 bg-stone-900 px-7 py-4 text-xs font-medium tracking-widest uppercase text-white transition hover:bg-stone-800"
          >
            Book a Site Consultation <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 border border-stone-400 px-7 py-4 text-xs font-semibold tracking-widest uppercase text-stone-900 transition hover:border-stone-900"
          >
            Browse Full Archive
          </Link>
        </div>
      </section>

      {/* HOME FOOTER */}
      <footer className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 border-t border-stone-300 px-6 py-8 text-xs text-stone-500 sm:flex-row md:px-12">
        <p>&copy; {new Date().getFullYear()} UrbanNest Architecture &amp; Interiors.</p>
        <div className="flex gap-6 font-medium">
          <Link to="/projects" className="hover:text-stone-900">Projects</Link>
          <Link to="/studio" className="hover:text-stone-900">Studio</Link>
          <Link to="/enquire" className="hover:text-stone-900">Enquire</Link>
        </div>
      </footer>
    </div>
  );
}

export default HeroSection;