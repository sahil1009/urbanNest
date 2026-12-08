import React, { useState, useRef, useEffect } from 'react';
import { ArrowUpRight, X, MapPin, Clock, Maximize2, Search } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useSearchParams, useNavigate } from 'react-router-dom';

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    id: 1,
    title: 'Altamount Road Residence',
    location: 'South Mumbai',
    category: 'Luxury Residence',
    duration: '36 weeks',
    area: '3,400 sq.ft',
    year: '2026',
    tags: ['luxury residence', 'bespoke interiors', 'natural stone'],
    image:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=85',
    summary:
      'Complete structural reconfiguration with fluted Burma teak joinery, Italian travertine floors, and acoustic glazing.',
    materials: 'Burma Teak, Honed Travertine, Brushed Brass, Lime Plaster',
    scope: 'Full Architectural Remodel, Structural Engineering & Turnkey Execution',
  },
  {
    id: 2,
    title: 'Colaba Heritage Apartment',
    location: 'Ballard Estate',
    category: 'Apartment Renovation',
    duration: '42 weeks',
    area: '2,850 sq.ft',
    year: '2025',
    tags: ['apartment renovation', 'bespoke interiors', 'high ceilings'],
    image:
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=85',
    summary:
      'Adaptive reuse of a 1920s warehouse apartment retaining original timber trusses alongside minimalist steel partitions.',
    materials: 'Reclaimed Teak, Blackened Mild Steel, Kota Stone, Linen',
    scope: 'Heritage Restoration, Spatial Planning & Custom Furniture',
  },
  {
    id: 3,
    title: 'Pali Hill Courtyard Villa',
    location: 'Bandra West',
    category: 'Luxury Residence',
    duration: '48 weeks',
    area: '4,600 sq.ft',
    year: '2026',
    tags: ['luxury residence', 'bespoke interiors', 'courtyard'],
    image:
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1600&q=85',
    summary:
      'Indoor-outdoor bungalow overhaul featuring lime-plastered walls, bespoke monolithic kitchen island, and shaded verandah.',
    materials: 'Micro-cement, Basalt Stone, White Oak, Hand-troweled Plaster',
    scope: 'Architecture, Landscape Integration & Bespoke Joinery',
  },
  {
    id: 4,
    title: 'Worli Sea-View Duplex',
    location: 'Worli',
    category: 'Bespoke Interiors',
    duration: '30 weeks',
    area: '3,100 sq.ft',
    year: '2025',
    tags: ['bespoke interiors', 'apartment renovation', 'minimalist'],
    image:
      'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1600&q=85',
    summary:
      'Double-height living room anchored by a cantilevered oak staircase and concealed pocket doors.',
    materials: 'Smoked Oak, Calacatta Marble, Architectural Bronze',
    scope: 'Interior Architecture, Lighting Design & Custom Millwork',
  },
  {
    id: 5,
    title: 'Juhu Tara Terrace Penthouse',
    location: 'Juhu',
    category: 'Luxury Residence',
    duration: '40 weeks',
    area: '4,150 sq.ft',
    year: '2026',
    tags: ['luxury residence', 'terrace', 'sea-facing'],
    image:
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1600&q=85',
    summary:
      'Top-floor coastal penthouse featuring a landscaped sky deck, motorized timber louvers, and open-plan entertaining suite.',
    materials: 'Ipe Decking, Limestone, Weathered Brass, Belgian Linen',
    scope: 'Penthouse Architecture, Terrace Landscape & Turnkey Build',
  },
  {
    id: 6,
    title: 'Malabar Hill Sky Residence',
    location: 'Malabar Hill',
    category: 'Luxury Residence',
    duration: '44 weeks',
    area: '3,900 sq.ft',
    year: '2025',
    tags: ['luxury residence', 'bespoke interiors', 'panoramic'],
    image:
      'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1600&q=85',
    summary:
      'Column-free corner apartment reimagined with book-matched Statuario marble slabs and gallery-grade lighting.',
    materials: 'Statuario Marble, American Walnut, Anodized Champagne Aluminum',
    scope: 'Full Structural Remodel & Bespoke Interior Architecture',
  },
  {
    id: 7,
    title: 'Khar West 3BHK Sanctuary',
    location: 'Khar West',
    category: 'Apartment Renovation',
    duration: '24 weeks',
    area: '1,850 sq.ft',
    year: '2026',
    tags: ['apartment renovation', 'minimalist', 'open-plan'],
    image:
      'https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1600&q=85',
    summary:
      'Light-filled family apartment opened up by removing non-load-bearing partitions and introducing sliding fluted glass screens.',
    materials: 'Ash Wood, Terrazzo, Fluted Glass, Matte Clay Paint',
    scope: 'Spatial Reconfiguration, MEP Overhaul & Custom Joinery',
  },
  {
    id: 8,
    title: 'Breach Candy Waterfront Flat',
    location: 'Breach Candy',
    category: 'Apartment Renovation',
    duration: '32 weeks',
    area: '2,600 sq.ft',
    year: '2025',
    tags: ['apartment renovation', 'luxury residence', 'coastal'],
    image:
      'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1600&q=85',
    summary:
      '1970s sea-facing residence modernized with marine-grade triple-glazed windows and warm herringbone oak flooring.',
    materials: 'European White Oak, Pietra Grey Marble, Brushed Nickel',
    scope: 'Acoustic Glazing, Full Interior Overhaul & Lighting',
  },
  {
    id: 9,
    title: 'Lower Parel Loft Studio',
    location: 'Lower Parel',
    category: 'Bespoke Interiors',
    duration: '26 weeks',
    area: '2,200 sq.ft',
    year: '2026',
    tags: ['bespoke interiors', 'industrial', 'custom millwork'],
    image:
      'https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?auto=format&fit=crop&w=1600&q=85',
    summary:
      'High-rise shell transformed with exposed board-formed concrete ceilings, blackened steel library shelving, and warm leather.',
    materials: 'Board-Formed Concrete, Blackened Steel, Saddle Leather, Teak',
    scope: 'Interior Architecture, Custom Metalwork & Furniture',
  },
  {
    id: 10,
    title: 'Versova Artists Bungalow',
    location: 'Versova',
    category: 'Luxury Residence',
    duration: '50 weeks',
    area: '4,200 sq.ft',
    year: '2025',
    tags: ['luxury residence', 'courtyard', 'heritage'],
    image:
      'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1600&q=85',
    summary:
      'Restoration and extension of a coastal cottage adding a double-height studio wing wrapped in Mangalore terracotta tiles.',
    materials: 'Terracotta, Reclaimed Burma Teak, Athangudi Tile, Lime Wash',
    scope: 'Architectural Extension, Restoration & Landscape Design',
  },
  {
    id: 11,
    title: 'Prabhadevi Minimalist Suite',
    location: 'Prabhadevi',
    category: 'Bespoke Interiors',
    duration: '22 weeks',
    area: '1,950 sq.ft',
    year: '2026',
    tags: ['bespoke interiors', 'minimalist', 'apartment renovation'],
    image:
      'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1600&q=85',
    summary:
      'Monochromatic sanctuary featuring flush wall paneling, concealed kitchen appliances, and custom-cast concrete basins.',
    materials: 'Micro-topping, Bleached Maple, Raw Linen, Brushed Steel',
    scope: 'Interior Design, Millwork Engineering & Styling',
  },
  {
    id: 12,
    title: 'Cuffe Parade Art Collector Home',
    location: 'Cuffe Parade',
    category: 'Bespoke Interiors',
    duration: '34 weeks',
    area: '3,250 sq.ft',
    year: '2025',
    tags: ['bespoke interiors', 'luxury residence', 'gallery'],
    image:
      'https://images.unsplash.com/photo-1615529328331-f8917597711f?auto=format&fit=crop&w=1600&q=85',
    summary:
      'Designed around a private South Asian art collection with museum-grade CRI-98 track lighting and travertine plinths.',
    materials: 'Roman Travertine, Ebonized Oak, Venetian Plaster, Bronze',
    scope: 'Gallery-Grade Lighting, Custom Display Millwork & Interiors',
  },
  {
    id: 13,
    title: 'Santacruz Garden Apartment',
    location: 'Santacruz West',
    category: 'Apartment Renovation',
    duration: '28 weeks',
    area: '2,100 sq.ft',
    year: '2026',
    tags: ['apartment renovation', 'courtyard', 'bespoke interiors'],
    image:
      'https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&w=1600&q=85',
    summary:
      'Ground-floor residence connected to a private tropical garden via full-height slim-profile aluminum bi-fold doors.',
    materials: 'Kota Stone, Burma Teak, Slim Aluminum Glazing, Cane',
    scope: 'Structural Opening, Garden Deck & Full Interior Refurb',
  },
  {
    id: 14,
    title: 'Powai Lakeview Villa',
    location: 'Powai',
    category: 'Luxury Residence',
    duration: '46 weeks',
    area: '4,800 sq.ft',
    year: '2025',
    tags: ['luxury residence', 'natural stone', 'bespoke interiors'],
    image:
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1600&q=85',
    summary:
      'Three-level hillside residence featuring cantilevered stone balconies, a private lap pool, and passive solar shading.',
    materials: 'Local Basalt, Teak Louvers, Terrazzo, Textured Stucco',
    scope: 'Ground-Up Architecture, Structural Design & Interiors',
  },
  {
    id: 15,
    title: 'Dadar Parsi Colony Heritage Flat',
    location: 'Dadar East',
    category: 'Apartment Renovation',
    duration: '30 weeks',
    area: '1,750 sq.ft',
    year: '2026',
    tags: ['apartment renovation', 'heritage', 'bespoke interiors'],
    image:
      'https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=1600&q=85',
    summary:
      'Thoughtful revival of a 1930s Art Deco apartment preserving original Minton floor tiles and curved teak verandah doors.',
    materials: 'Restored Minton Tile, Burma Teak, Brass Hardware, Lime Plaster',
    scope: 'Art Deco Conservation, Kitchen Modernization & Joinery',
  },
  {
    id: 16,
    title: 'BKC Executive Penthouse',
    location: 'Bandra Kurla Complex',
    category: 'Bespoke Interiors',
    duration: '28 weeks',
    area: '3,500 sq.ft',
    year: '2026',
    tags: ['bespoke interiors', 'luxury residence', 'minimalist'],
    image:
      'https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?auto=format&fit=crop&w=1600&q=85',
    summary:
      'Tailored urban residence integrating automated acoustic drapes, a private study library, and a monolithic marble bar.',
    materials: 'Nero Marquina Marble, Smoked Eucalyptus, Gunmetal Steel',
    scope: 'Smart Home Integration, Custom Millwork & Turnkey Interiors',
  },
  {
    id: 17,
    title: 'Alibaug Weekend Retreat',
    location: 'Alibaug (Mumbai Ferry)',
    category: 'Luxury Residence',
    duration: '52 weeks',
    area: '5,400 sq.ft',
    year: '2025',
    tags: ['luxury residence', 'courtyard', 'natural stone'],
    image:
      'https://images.unsplash.com/photo-1600585154084-4e5fe7c39198?auto=format&fit=crop&w=1600&q=85',
    summary:
      'Low-slung pavilion house set within a coconut grove, built from local laterite stone and deep shaded verandahs.',
    materials: 'Laterite Stone, Reclaimed Teak, Polished IPS Flooring, Bamboo',
    scope: 'Architecture, Master Planning, Pool & Landscape',
  },
  {
    id: 18,
    title: 'Kemps Corner Duplex Remodel',
    location: 'Kemps Corner',
    category: 'Apartment Renovation',
    duration: '34 weeks',
    area: '2,750 sq.ft',
    year: '2026',
    tags: ['apartment renovation', 'bespoke interiors', 'custom millwork'],
    image:
      'https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=1600&q=85',
    summary:
      'Two separate apartments merged vertically via a sculpted steel-and-oak spiral stair and double-height dining void.',
    materials: 'White Oak, Powder-Coated Steel, Botticino Marble, Linen',
    scope: 'Structural Slab Cutout, Staircase Engineering & Interiors',
  },
];

const categories = [
  'All',
  'Luxury Residence',
  'Apartment Renovation',
  'Bespoke Interiors',
];

function ProjectLibrary() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [localSearch, setLocalSearch] = useState('');
  const [activeProjectModal, setActiveProjectModal] = useState(null);
  const sectionRef = useRef(null);
  const modalBoxRef = useRef(null);

  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const activeBrief = searchParams.get('brief') || '';

  const handleClearBrief = () => {
    setSearchParams({});
  };

  const handleEnquireNavigation = (projectMessage) => {
    navigate(`/enquire?project=${encodeURIComponent(projectMessage)}`);
  };

  // Page & Card Entrance Animations
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.from('.library-header', {
        y: 24,
        opacity: 0,
        duration: 0.75,
      }).from(
        '.library-card',
        {
          y: 36,
          opacity: 0,
          duration: 0.85,
          stagger: 0.08,
          clearProps: 'transform,opacity',
        },
        0.2
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [selectedCategory, activeBrief]);

  // Modal Entrance Animation
  useEffect(() => {
    if (activeProjectModal && modalBoxRef.current) {
      gsap.fromTo(
        modalBoxRef.current,
        { y: 24, opacity: 0, scale: 0.98 },
        { y: 0, opacity: 1, scale: 1, duration: 0.4, ease: 'power3.out' }
      );
    }
  }, [activeProjectModal]);

  const filteredProjects = projects.filter((project) => {
    const searchTerm = (activeBrief || localSearch).trim().toLowerCase();

    if (searchTerm) {
      return (
        project.title.toLowerCase().includes(searchTerm) ||
        project.category.toLowerCase().includes(searchTerm) ||
        project.location.toLowerCase().includes(searchTerm) ||
        project.summary.toLowerCase().includes(searchTerm) ||
        project.materials.toLowerCase().includes(searchTerm) ||
        project.tags.some((t) => t.toLowerCase().includes(searchTerm))
      );
    }

    return selectedCategory === 'All' || project.category === selectedCategory;
  });

  return (
    <section
      id="library"
      ref={sectionRef}
      className="mx-auto max-w-7xl px-6 py-16 md:px-12 md:py-24"
    >
      {/* Header Row */}
      <div className="library-header flex flex-col justify-between gap-6 border-b border-stone-300 pb-8 lg:flex-row lg:items-end">
        <div>
          <p className="mb-2 text-xs font-medium tracking-[0.2em] uppercase text-stone-500">
            Selected Works ({filteredProjects.length}) &bull; 2024–2026
          </p>
          <h1 className="font-serif text-4xl font-semibold tracking-tight text-stone-900 md:text-5xl">
            Architectural Library
          </h1>
        </div>

        {/* Category Filter Tabs + Quick Search */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <div className="relative">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-stone-400" />
            <input
              type="text"
              value={localSearch}
              onChange={(e) => {
                setLocalSearch(e.target.value);
                if (activeBrief) handleClearBrief();
              }}
              placeholder="Search neighborhood or style..."
              className="w-full border border-stone-300 bg-white/70 py-2 pr-3 pl-8 text-xs text-stone-900 placeholder:text-stone-400 focus:border-stone-900 focus:outline-none sm:w-56"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setSelectedCategory(cat);
                  setLocalSearch('');
                  if (activeBrief) handleClearBrief();
                }}
                className={`cursor-pointer px-4 py-2 text-xs font-medium tracking-wide transition ${
                  selectedCategory === cat && !activeBrief && !localSearch
                    ? 'bg-stone-900 text-[#F6F4F0]'
                    : 'border border-stone-300 bg-transparent text-stone-700 hover:border-stone-900'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Active Brief Banner from Hero URL Query */}
      {activeBrief && (
        <div className="mt-6 flex items-center justify-between border border-stone-300 bg-stone-200/60 px-4 py-3 text-sm text-stone-800">
          <span>
            Showing architectural studies matching:{' '}
            <strong className="font-semibold">“{activeBrief}”</strong>
          </span>
          <button
            type="button"
            onClick={handleClearBrief}
            className="inline-flex cursor-pointer items-center gap-1 text-xs font-medium uppercase tracking-wider text-stone-600 hover:text-stone-900"
          >
            Reset <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      {/* Editorial 2-Column Project Grid */}
      {filteredProjects.length === 0 ? (
        <div className="mt-16 border border-stone-300 bg-white/60 p-10 text-center">
          <p className="font-serif text-2xl font-semibold text-stone-900">
            No archived case studies matched “{activeBrief || localSearch}”.
          </p>
          <p className="mt-2 text-sm text-stone-600">
            We take on custom residential commissions across Mumbai—share your brief directly with our studio.
          </p>
          <div className="mt-6 flex justify-center gap-3">
            <button
              type="button"
              onClick={() => {
                handleClearBrief();
                setLocalSearch('');
              }}
              className="cursor-pointer border border-stone-300 px-5 py-2.5 text-xs font-medium uppercase tracking-wider text-stone-800 hover:border-stone-900"
            >
              View All 18 Projects
            </button>
            <button
              type="button"
              onClick={() =>
                handleEnquireNavigation(`Custom brief: ${activeBrief || localSearch}`)
              }
              className="cursor-pointer bg-stone-900 px-5 py-2.5 text-xs font-medium uppercase tracking-wider text-white hover:bg-stone-800"
            >
              Discuss This Brief
            </button>
          </div>
        </div>
      ) : (
        <div className="mt-12 grid grid-cols-1 gap-x-10 gap-y-16 md:grid-cols-2">
          {filteredProjects.map((project) => (
            <article key={project.id} className="library-card group flex flex-col">
              <div
                onClick={() => setActiveProjectModal(project)}
                className="relative aspect-[4/3] w-full cursor-pointer overflow-hidden bg-stone-200"
              >
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <span className="absolute top-4 left-4 bg-[#F6F4F0]/90 px-3 py-1 text-[11px] font-medium tracking-wider uppercase text-stone-800 backdrop-blur-xs">
                  {project.category}
                </span>
                <span className="absolute right-4 bottom-4 bg-stone-900/85 px-3 py-1.5 text-[11px] font-medium tracking-wider uppercase text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  View Case Study
                </span>
              </div>

              <div className="mt-5 flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-medium text-stone-500">
                    {project.location} &bull; {project.area} &bull; {project.duration}
                  </p>
                  <h2
                    onClick={() => setActiveProjectModal(project)}
                    className="mt-1 cursor-pointer font-serif text-2xl font-semibold text-stone-900 transition-opacity hover:opacity-70 md:text-3xl"
                  >
                    {project.title}
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    handleEnquireNavigation(
                      `Interested in a project similar to ${project.title} (${project.category})`
                    )
                  }
                  className="mt-1 inline-flex shrink-0 cursor-pointer items-center gap-1 border-b border-stone-900 pb-0.5 text-xs font-semibold tracking-wide text-stone-900 transition-opacity hover:opacity-65"
                >
                  Enquire <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-stone-600">
                {project.summary}
              </p>
            </article>
          ))}
        </div>
      )}

      {/* Case Study Detail Modal */}
      {activeProjectModal && (
        <div
          onClick={() => setActiveProjectModal(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs md:p-8"
        >
          <div
            ref={modalBoxRef}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto bg-[#F6F4F0] text-stone-900 shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setActiveProjectModal(null)}
              aria-label="Close case study"
              className="absolute top-4 right-4 z-10 cursor-pointer rounded-full bg-stone-900/85 p-2 text-white transition hover:bg-stone-900"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="aspect-[16/9] w-full overflow-hidden bg-stone-200">
              <img
                src={activeProjectModal.image}
                alt={activeProjectModal.title}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="p-6 md:p-10">
              <p className="text-xs font-medium tracking-[0.2em] uppercase text-stone-500">
                {activeProjectModal.category} &bull; {activeProjectModal.year}
              </p>
              <h3 className="mt-2 font-serif text-3xl font-semibold text-stone-900 md:text-4xl">
                {activeProjectModal.title}
              </h3>

              {/* Quick Specs Row */}
              <div className="mt-6 grid grid-cols-3 gap-4 border-y border-stone-300 py-4 text-xs font-medium text-stone-700">
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-stone-500" />
                  <span>{activeProjectModal.location}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Maximize2 className="h-4 w-4 text-stone-500" />
                  <span>{activeProjectModal.area}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-stone-500" />
                  <span>{activeProjectModal.duration}</span>
                </div>
              </div>

              <p className="mt-6 text-sm leading-relaxed text-stone-700 md:text-base">
                {activeProjectModal.summary}
              </p>

              <div className="mt-6 space-y-2 text-sm">
                <p>
                  <strong className="font-semibold text-stone-900">Scope:</strong>{' '}
                  <span className="text-stone-600">{activeProjectModal.scope}</span>
                </p>
                <p>
                  <strong className="font-semibold text-stone-900">Material Palette:</strong>{' '}
                  <span className="text-stone-600">{activeProjectModal.materials}</span>
                </p>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => {
                    const msg = `Interested in a project similar to ${activeProjectModal.title} (${activeProjectModal.category})`;
                    setActiveProjectModal(null);
                    handleEnquireNavigation(msg);
                  }}
                  className="inline-flex cursor-pointer items-center gap-2 bg-stone-900 px-6 py-3 text-xs font-medium tracking-widest uppercase text-white transition hover:bg-stone-800"
                >
                  Request Similar Estimate <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default ProjectLibrary;