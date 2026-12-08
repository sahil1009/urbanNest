import React, { useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const processSteps = [
  {
    step: '01',
    title: 'Feasibility & Spatial Audit',
    description:
      'On-site structural assessment, natural light mapping, and preliminary budget alignment before a single drawing is finalized.',
  },
  {
    step: '02',
    title: 'Architectural & Material Detailing',
    description:
      'Full 3D spatial layouts, bespoke millwork joinery drawings, and tactile stone, timber, and lime-plaster sample boards.',
  },
  {
    step: '03',
    title: 'Turnkey Site Execution',
    description:
      'Dedicated site engineers and master craftsmen deliver fixed-timeline construction with weekly milestone reporting.',
  },
];

function StudioPage() {
  const studioRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.from('.studio-hero-left', {
        y: 28,
        opacity: 0,
        duration: 0.85,
      })
        .from(
          '.studio-hero-right',
          {
            y: 24,
            opacity: 0,
            duration: 0.8,
          },
          0.15
        )
        .from(
          '.studio-image-wrap',
          {
            y: 32,
            opacity: 0,
            duration: 0.9,
          },
          0.25
        )
        .from(
          '.studio-metric',
          {
            y: 20,
            opacity: 0,
            duration: 0.7,
            stagger: 0.12,
          },
          0.45
        );

      gsap.from('.process-card', {
        y: 32,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.process-section',
          start: 'top 82%',
        },
      });
    }, studioRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={studioRef} className="mx-auto max-w-7xl px-6 py-16 md:px-12 md:py-24">
      {/* Top Editorial Intro */}
      <div className="grid grid-cols-1 gap-12 border-b border-stone-300 pb-16 lg:grid-cols-12 lg:items-end">
        <div className="studio-hero-left lg:col-span-7">
          <p className="mb-3 text-xs font-medium tracking-[0.2em] uppercase text-stone-500">
            The Practice &bull; Mumbai
          </p>
          <h1 className="font-serif text-4xl leading-[1.08] font-semibold tracking-tight text-stone-900 sm:text-5xl md:text-6xl">
            Single-point accountability from architectural drawings to final handover.
          </h1>
        </div>

        <div className="studio-hero-right space-y-4 text-sm leading-relaxed text-stone-600 md:text-base lg:col-span-5">
          <p>
            UrbanNest is a residential architecture and interior practice based in
            Kala Ghoda, Mumbai. By uniting architects, structural engineers, and
            custom joiners under one roof, we eliminate contractor friction and
            timeline overruns.
          </p>
        </div>
      </div>

      {/* Architectural Studio Image + Key Metrics */}
      <div className="mt-16 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
        <div className="studio-image-wrap aspect-[16/10] overflow-hidden bg-stone-200 lg:col-span-7">
          <img
            src="https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1600&q=85"
            alt="UrbanNest architectural studio material library and workspace"
            className="h-full w-full object-cover"
          />
        </div>

        <div className="space-y-8 lg:col-span-5">
          <h2 className="font-serif text-3xl font-semibold text-stone-900 md:text-4xl">
            Built around material honesty and quiet longevity.
          </h2>
          <p className="text-sm leading-relaxed text-stone-600 md:text-base">
            Whether restoring a 1920s Ballard Estate apartment or reconfiguring
            a sea-facing duplex in Worli, we prioritize cross-ventilation,
            natural stone, reclaimed Burma teak, and concealed architectural
            detailing.
          </p>

          <div className="grid grid-cols-3 gap-6 border-t border-stone-300 pt-8">
            <div className="studio-metric">
              <p className="font-serif text-3xl font-semibold text-stone-900 md:text-4xl">42+</p>
              <p className="mt-1 text-xs font-medium text-stone-500">Homes Delivered</p>
            </div>
            <div className="studio-metric">
              <p className="font-serif text-3xl font-semibold text-stone-900 md:text-4xl">100%</p>
              <p className="mt-1 text-xs font-medium text-stone-500">Turnkey Delivery</p>
            </div>
            <div className="studio-metric">
              <p className="font-serif text-3xl font-semibold text-stone-900 md:text-4xl">10 Yr</p>
              <p className="mt-1 text-xs font-medium text-stone-500">Structural Warranty</p>
            </div>
          </div>
        </div>
      </div>

      {/* 3-Stage Process */}
      <div className="process-section mt-24 border-t border-stone-300 pt-16">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-medium tracking-[0.2em] uppercase text-stone-500">
              How We Work
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-stone-900 md:text-4xl">
              Three phases from brief to keys
            </h2>
          </div>

          <Link
            to="/enquire"
            className="inline-flex items-center gap-1.5 border-b border-stone-900 pb-1 text-xs font-semibold tracking-wider uppercase text-stone-900 transition-opacity hover:opacity-65"
          >
            Schedule a Consultation <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {processSteps.map((item) => (
            <div
              key={item.step}
              className="process-card border border-stone-300 bg-white/60 p-8"
            >
              <span className="font-serif text-2xl font-semibold text-stone-400">
                {item.step}
              </span>
              <h3 className="mt-4 font-serif text-2xl font-semibold text-stone-900">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-stone-600">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default StudioPage;