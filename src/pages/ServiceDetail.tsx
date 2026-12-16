import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, Calendar, ChevronRight, MessageCircle } from 'lucide-react';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import NotFound from './NotFound';
import { SERVICE_CATEGORIES } from '../data/services';
import {
  getServiceCategoryDetails,
  getServiceDetails,
  nameToServiceSlug,
  type ServiceCategoryDetail,
} from '../data/serviceContent';

function ServiceCategoryPage({ category }: { category: ServiceCategoryDetail }) {
  const images = category.images.slice(0, 6);

  return (
    <div className="min-h-screen bg-[#faf6f7] text-[#2e1c22]">
      <Navigation />

      <section className="relative isolate flex min-h-[440px] items-end overflow-hidden bg-[#2e1c22] px-4 pb-14 pt-36 sm:px-8 md:min-h-[520px] md:pb-20 md:pt-44 lg:px-10">
        <img
          src={category.images[0].src}
          alt=""
          className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#21151a]/85 via-[#21151a]/55 to-[#21151a]/15" />
        <div className="relative z-10 mx-auto w-full max-w-[1400px]">
          <Link
            to="/#services"
            className="mb-7 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-white/85 transition-colors hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            All services
          </Link>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#f3c6d0]">
            VL Medspa services
          </p>
          <h1 className="max-w-4xl font-serif text-4xl font-normal leading-tight text-white sm:text-5xl md:text-7xl">
            {category.name}
          </h1>
        </div>
      </section>

      <main className="mx-auto max-w-[1400px] px-4 py-14 sm:px-8 md:py-20 lg:px-10">
        <section className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#d8617c]">
              Service overview
            </p>
            <h2 className="mb-5 font-serif text-3xl leading-tight text-[#2e1c22] sm:text-4xl">
              Explore {category.name}
            </h2>
            <p className="max-w-3xl text-base font-light leading-relaxed text-[#5c4a50]">
              {category.description}
            </p>
            <Link
              to="/contact"
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#d8617c] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.15em] text-white transition-colors hover:bg-[#c44f6a]"
            >
              <MessageCircle className="h-4 w-4" />
              Ask our concierge
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
          <figure className="overflow-hidden rounded-2xl border border-[#f0d5dd] bg-white shadow-sm">
            <img
              src={category.images[0].src}
              alt={category.images[0].alt}
              className="aspect-[4/3] w-full object-cover"
            />
          </figure>
        </section>

        <section className="mt-16 border-t border-[#f0d5dd] pt-12 md:mt-20 md:pt-16">
          <div className="mb-7 max-w-3xl">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#d8617c]">
              Services in this category
            </p>
            <h2 className="font-serif text-3xl text-[#2e1c22]">Explore the services</h2>
          </div>
          <div
            aria-label="Services in this category"
            className="hide-scrollbar -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain px-4 pb-4 scroll-smooth sm:-mx-8 sm:px-8 lg:mx-0 lg:px-0"
            role="region"
            tabIndex={0}
          >
            {category.services.map((service) => (
              <article
                key={service.slug}
                className="w-[85vw] max-w-sm shrink-0 snap-start rounded-2xl border border-[#f0d5dd] bg-white p-5 sm:p-6"
              >
                <h3 className="font-serif text-xl text-[#2e1c22]">{service.name}</h3>
                <p className="mt-3 text-sm font-light leading-relaxed text-[#5c4a50]">
                  {service.description}
                </p>
              </article>
            ))}
          </div>
          {category.services.length > 1 && (
            <div className="mt-4 flex items-center justify-center gap-2 text-[11px] uppercase tracking-[0.16em] text-[#856b73]">
              <span>Swipe left to see more</span>
              <ChevronRight className="h-4 w-4 animate-pulse text-[#d8617c]" aria-hidden="true" />
            </div>
          )}
        </section>

        {images.length > 1 && (
          <section className="mt-16 border-t border-[#f0d5dd] pt-12 md:mt-20 md:pt-16">
            <div className="mb-7">
              <p className="mb-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#d8617c]">
                At VL Medspa
              </p>
              <h2 className="font-serif text-3xl text-[#2e1c22]">Service photos</h2>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5">
              {images.slice(1).map((image) => (
                <figure key={image.id} className="overflow-hidden rounded-xl border border-[#f0d5dd] bg-white">
                  <img
                    src={image.src}
                    alt={image.alt}
                    loading="lazy"
                    className="aspect-[4/5] w-full object-cover"
                  />
                </figure>
              ))}
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default function ServiceDetail() {
  const { slug } = useParams();
  const category = slug ? getServiceCategoryDetails(slug) : undefined;
  const service = slug && !category ? getServiceDetails(slug) : undefined;

  if (category) return <ServiceCategoryPage category={category} />;
  if (!service) return <NotFound />;

  const relatedServices = SERVICE_CATEGORIES
    .find((category) => category.id === service.categoryId)
    ?.services.filter((name) => name !== service.name)
    .slice(0, 4) ?? [];

  return (
    <div className="min-h-screen bg-[#faf6f7] text-[#2e1c22]">
      <Navigation />

      <section className="relative isolate flex min-h-[440px] items-end overflow-hidden bg-[#2e1c22] px-4 pb-14 pt-36 sm:px-8 md:min-h-[520px] md:pb-20 md:pt-44 lg:px-10">
        <img
          src={service.images[0].src}
          alt=""
          className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#21151a]/85 via-[#21151a]/55 to-[#21151a]/15" />
        <div className="relative z-10 mx-auto w-full max-w-[1400px]">
          <Link
            to="/#services"
            className="mb-7 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-white/85 transition-colors hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            All services
          </Link>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#f3c6d0]">
            {service.categoryName}
          </p>
          <h1 className="max-w-4xl font-serif text-4xl font-normal leading-tight text-white sm:text-5xl md:text-7xl">
            {service.name}
          </h1>
        </div>
      </section>

      <main className="mx-auto max-w-[1400px] px-4 py-14 sm:px-8 md:py-20 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <section className="lg:col-span-7">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#d8617c]">
              Service overview
            </p>
            <h2 className="mb-5 font-serif text-3xl leading-tight text-[#2e1c22] sm:text-4xl">
              About {service.name}
            </h2>
            <p className="max-w-3xl text-base font-light leading-relaxed text-[#5c4a50]">
              {service.description}
            </p>

            <div className="mt-9 rounded-2xl border border-[#f0d5dd] bg-white p-6 sm:p-8">
              <h3 className="mb-4 font-serif text-2xl text-[#2e1c22]">Planning your appointment</h3>
              <ul className="space-y-4 text-sm font-light leading-relaxed text-[#5c4a50]">
                <li>Tell our concierge which service you are interested in and what you would like to discuss.</li>
                <li>Ask the team about preparation, suitability, and what to expect for this service.</li>
                <li>Confirm appointment details and any next steps directly with the clinic.</li>
              </ul>
              <p className="mt-5 border-t border-[#f0d5dd] pt-4 text-xs leading-relaxed text-[#856b73]">
                Service details and recommendations can vary. Please confirm the approach and any preparation with the clinic before your appointment.
              </p>
            </div>
          </section>

          <aside className="lg:col-span-5">
            <div className="rounded-2xl border border-[#f0d5dd] bg-white p-6 shadow-sm sm:p-8">
              <span className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#fceef2] text-[#d8617c]">
                <Calendar className="h-5 w-5" />
              </span>
              <h2 className="font-serif text-2xl text-[#2e1c22]">Ready to learn more?</h2>
              <p className="mt-3 text-sm font-light leading-relaxed text-[#5c4a50]">
                Our concierge can answer questions about {service.name.toLowerCase()} and help you plan a visit.
              </p>
              <Link
                to="/contact"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#d8617c] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.15em] text-white transition-colors hover:bg-[#c44f6a]"
              >
                <MessageCircle className="h-4 w-4" />
                Contact the concierge
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </aside>
        </div>

        <section className="mt-16 border-t border-[#f0d5dd] pt-12 md:mt-20 md:pt-16">
          <div className="mb-7">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#d8617c]">
              At VL Medspa
            </p>
            <h2 className="font-serif text-3xl text-[#2e1c22]">Service photos</h2>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5">
            {service.images.map((image) => (
              <figure key={image.id} className="overflow-hidden rounded-xl border border-[#f0d5dd] bg-white">
                <img
                  src={image.src}
                  alt={image.alt}
                  loading="lazy"
                  className="aspect-[4/5] w-full object-cover"
                />
              </figure>
            ))}
          </div>
        </section>

        {relatedServices.length > 0 && (
          <section className="mt-16 border-t border-[#f0d5dd] pt-12 md:mt-20 md:pt-16">
            <h2 className="mb-6 font-serif text-3xl text-[#2e1c22]">Explore related services</h2>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {relatedServices.map((name) => (
                <Link
                  key={name}
                  to={`/services/${nameToServiceSlug(name)}`}
                  className="flex items-center justify-between gap-3 rounded-xl border border-[#f0d5dd] bg-white p-4 text-sm text-[#5c4a50] transition-colors hover:border-[#d8617c]/50 hover:text-[#b8435f]"
                >
                  {name}
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[#d8617c]" />
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
}
