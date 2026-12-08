import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Check, MessageCircle, ArrowRight, ArrowLeft } from 'lucide-react';

function EnquirePage() {
  const [searchParams] = useSearchParams();
  const projectParam = searchParams.get('project') || '';

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [location, setLocation] = useState('');
  const [scope, setScope] = useState(projectParam);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (projectParam) {
      setScope(projectParam);
    }
  }, [projectParam]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    setSubmitted(true);
  };

  const whatsappMessage = encodeURIComponent(
    `Hi UrbanNest, I'm ${name || 'a homeowner'}${
      location ? ` in ${location}` : ''
    }. I'd like to discuss an architectural project${
      scope ? `: ${scope}` : ''
    }.`
  );

  return (
    <section className="mx-auto max-w-7xl px-6 py-16 md:px-12 md:py-24">
      <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
        {/* Left Studio Contact Info */}
        <div className="lg:col-span-5">
          <p className="mb-3 text-xs tracking-[0.2em] uppercase text-stone-500">
            Start a Conversation
          </p>
          <h1 className="font-serif text-4xl leading-tight font-normal text-stone-900 md:text-5xl">
            Book a site visit or initial feasibility call.
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-stone-600 md:text-base">
            Share your property neighborhood, approximate carpet area, and target
            move-in timeline. A principal architect responds within 24 hours.
          </p>

          <div className="mt-10 space-y-5 border-t border-stone-300 pt-8 text-sm text-stone-700">
            <div>
              <span className="block text-xs tracking-wider uppercase text-stone-400">
                Studio Address
              </span>
              <p className="mt-1">
                3rd Floor, Heritage House, Kala Ghoda, Fort, Mumbai 400001
              </p>
            </div>
            <div>
              <span className="block text-xs tracking-wider uppercase text-stone-400">
                Direct Enquiries
              </span>
              <p className="mt-1">hello@urbannest.in &bull; +91 72766 33710</p>
            </div>
          </div>
        </div>

        {/* Right Consultation Form */}
        <div className="lg:col-span-6 lg:col-start-7">
          {submitted ? (
            <div className="border border-stone-300 bg-white p-8 md:p-10">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-stone-900 text-white">
                <Check className="h-5 w-5" />
              </div>
              <h2 className="mt-4 font-serif text-3xl text-stone-900">
                Brief received, {name}.
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-stone-600">
                Our senior architect will reach out on{' '}
                <strong className="font-medium text-stone-900">{phone}</strong>{' '}
                within one business day to schedule your site walkthrough.
              </p>
              <div className="mt-6 flex flex-wrap gap-4">
                <a
                  href={`https://wa.me/917276633710?text=${whatsappMessage}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 bg-stone-900 px-5 py-3 text-xs tracking-wider uppercase text-white transition hover:bg-stone-800"
                >
                  <MessageCircle className="h-4 w-4" /> Continue on WhatsApp
                </a>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="cursor-pointer border border-stone-300 px-5 py-3 text-xs tracking-wider uppercase text-stone-700 hover:border-stone-900"
                >
                  Edit Brief
                </button>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="space-y-6 border border-stone-300 bg-white p-8 md:p-10"
            >
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <label className="block text-xs tracking-wider uppercase text-stone-500">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Rohan Mehta"
                    className="mt-2 w-full border-b border-stone-300 pb-2 text-sm text-stone-900 focus:border-stone-900 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs tracking-wider uppercase text-stone-500">
                    Phone / WhatsApp *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98200 00000"
                    className="mt-2 w-full border-b border-stone-300 pb-2 text-sm text-stone-900 focus:border-stone-900 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs tracking-wider uppercase text-stone-500">
                  Neighborhood / Property Location
                </label>
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="e.g., Bandra West, Worli, South Mumbai"
                  className="mt-2 w-full border-b border-stone-300 pb-2 text-sm text-stone-900 focus:border-stone-900 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs tracking-wider uppercase text-stone-500">
                  Project Scope &amp; Timeline
                </label>
                <textarea
                  rows={3}
                  value={scope}
                  onChange={(e) => setScope(e.target.value)}
                  placeholder="Describe your apartment/villa size, structural changes, or target handover..."
                  className="mt-2 w-full border-b border-stone-300 pb-2 text-sm text-stone-900 focus:border-stone-900 focus:outline-none"
                />
              </div>

              <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="submit"
                  className="inline-flex cursor-pointer items-center justify-center gap-2 bg-stone-900 px-6 py-3.5 text-xs font-medium tracking-widest uppercase text-white transition hover:bg-stone-800"
                >
                  Request Site Visit <ArrowRight className="h-4 w-4" />
                </button>

                <a
                  href={`https://wa.me/917276633710?text=${whatsappMessage}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 border border-stone-300 px-5 py-3.5 text-xs font-medium tracking-wider uppercase text-stone-800 transition hover:border-stone-900"
                >
                  <MessageCircle className="h-4 w-4 text-emerald-700" />
                  WhatsApp Us
                </a>
              </div>
            </form>
          )}

          <div className="mt-6">
            <Link
              to="/projects"
              className="inline-flex items-center gap-1.5 text-xs tracking-wider uppercase text-stone-500 hover:text-stone-900"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Back to Projects
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default EnquirePage;