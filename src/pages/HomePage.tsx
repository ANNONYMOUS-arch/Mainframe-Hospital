import { ArrowRight, Clock, Info, MapPin, Phone, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { IllustrativeImage } from '../components/IllustrativeImage';
import { GOOGLE_MAPS_EXTERNAL_URL } from '../config/hospitalConfig';
import { useHospitalConfig } from '../context/HospitalContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function HomePage() {
  const { config } = useHospitalConfig();

  useDocumentTitle(
    'Mainframe Hospital | Healthcare & Patient Care in Oribanwa, Lagos',
    'Discover Mainframe Hospital at 5/7 Oribanwa Phase 1 Road, off Eputu Town, Lagos 105101. Call 0816 932 3307 for patient enquiries and hospital information.'
  );

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-white py-12 sm:py-16 lg:py-20">
        <div className="mx-auto grid max-w-[1200px] items-stretch gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-sm font-medium text-teal-accent-700">
              Mainframe Hospital <span aria-hidden="true">·</span> Oribanwa, Lagos
            </p>
            <h1
              className="mt-3 font-bold tracking-tight text-medical-950"
              style={{
                fontSize: 'clamp(2.25rem, 4vw, 3.5rem)',
                lineHeight: 1.12,
                textWrap: 'balance',
              }}
            >
              Healthcare and Patient Care You Can Reach.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              Discover Mainframe Hospital, located in Oribanwa, Lagos. Explore hospital information
              and contact the facility for enquiries.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={config.telephoneHref}
                className="inline-flex min-h-[48px] shrink-0 items-center gap-2.5 whitespace-nowrap rounded-lg bg-medical-900 px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-medical-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-medical-900"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>Call {config.telephoneDisplay}</span>
              </a>

              <Link
                to="/contact"
                className="inline-flex min-h-[48px] shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-medical-950 transition-colors duration-150 hover:border-medical-700 hover:bg-medical-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-medical-700"
              >
                <span>Contact &amp; Directions</span>
                <ArrowRight className="h-4 w-4 text-teal-accent-600" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="flex flex-col justify-center lg:col-span-6">
            <IllustrativeImage
              photo={config.photos.heroReception}
              aspectClass="aspect-video lg:h-full lg:min-h-[360px]"
            />
          </div>
        </div>
      </section>

      {/* 4-Column Verified Facts Strip */}
      <section
        aria-label="Hospital Key Details"
        className="border-y border-slate-200 bg-slate-50 py-8"
      >
        <div className="mx-auto grid max-w-[1200px] gap-6 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:gap-8 lg:px-8">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
              <MapPin className="h-4 w-4 text-teal-accent-600" aria-hidden="true" />
              <span>Address</span>
            </div>
            <p className="mt-2 text-sm font-medium leading-relaxed text-slate-900">
              {config.addressLine}, {config.cityPostalCountry}
            </p>
          </div>

          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
              <Phone className="h-4 w-4 text-teal-accent-600" aria-hidden="true" />
              <span>Telephone</span>
            </div>
            <p className="mt-2">
              <a
                href={config.telephoneHref}
                className="text-base font-bold tabular-nums text-medical-950 underline-offset-4 hover:underline"
              >
                {config.telephoneDisplay}
              </a>
            </p>
            <p className="mt-0.5 text-xs text-slate-500">Direct facility enquiry line</p>
          </div>

          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
              <Star className="h-4 w-4 text-teal-accent-600" aria-hidden="true" />
              <span>Google Listing Rating</span>
            </div>
            <p className="mt-2 text-base font-bold tabular-nums text-medical-950">
              {config.googleRating} / 5.0
            </p>
            <p className="mt-0.5 text-xs text-slate-500">
              Based on {config.googleReviewCount} public Google reviews
            </p>
          </div>

          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
              <Clock className="h-4 w-4 text-teal-accent-600" aria-hidden="true" />
              <span>Listed Operating Hours</span>
            </div>
            <p className="mt-2 text-base font-bold text-medical-950">{config.operatingHours}</p>
            <p className="mt-0.5 text-xs font-medium text-amber-800">
              {config.hoursConfirmed
                ? 'Confirmed by management'
                : 'Pending management confirmation'}
            </p>
          </div>
        </div>
      </section>

      {/* Hospital Overview */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto grid max-w-[1200px] items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
          <div className="lg:col-span-6">
            <IllustrativeImage
              photo={config.photos.exterior}
              aspectClass="aspect-[4/3]"
            />
          </div>

          <div className="lg:col-span-6">
            <p className="text-sm font-medium text-teal-accent-700">01. Hospital Overview</p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-medical-950 sm:text-3xl">
              Serving Oribanwa and Eputu Town
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Mainframe Hospital is situated at {config.fullAddress}. This official website preview
              presents verified contact details and location guidance while hospital leadership
              reviews departmental descriptions, staff directories, and clinical service listings.
            </p>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Visitors seeking immediate information about availability, visiting arrangements, or
              directions should contact the hospital reception line directly.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-5">
              <Link
                to="/about"
                className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-medical-900 underline-offset-4 hover:underline"
              >
                <span>Read About Mainframe Hospital</span>
                <ArrowRight className="h-4 w-4 text-teal-accent-600" aria-hidden="true" />
              </Link>
              <a
                href={GOOGLE_MAPS_EXTERNAL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-teal-accent-700 underline-offset-4 hover:underline"
              >
                <span>View Location on Google Maps</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Medical Services Preview */}
      <section className="border-y border-slate-200 bg-slate-50 py-16 sm:py-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-teal-accent-700">02. Medical Services</p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-medical-950 sm:text-3xl">
                Services Directory &amp; Availability
              </h2>
            </div>
            <Link
              to="/services"
              className="inline-flex min-h-[44px] shrink-0 items-center gap-2 text-sm font-semibold text-medical-900 underline-offset-4 hover:underline"
            >
              <span>View Medical Services Page</span>
              <ArrowRight className="h-4 w-4 text-teal-accent-600" aria-hidden="true" />
            </Link>
          </div>

          {config.services.length === 0 ? (
            <div className="mt-8 rounded-xl border border-slate-200 bg-white p-8 sm:p-10">
              <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                <div className="max-w-2xl">
                  <div className="flex items-center gap-2.5 text-sm font-semibold text-medical-950">
                    <Info className="h-5 w-5 shrink-0 text-teal-accent-600" aria-hidden="true" />
                    <span>Official Service List Awaiting Management Confirmation</span>
                  </div>
                  <p className="mt-3 text-base leading-relaxed text-slate-600">
                    To ensure complete accuracy for patients and families, Mainframe Hospital does
                    not publish unverified medical specialities, treatments, or departments. Please
                    contact the hospital directly for the current list of medical services.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3 shrink-0">
                  <a
                    href={config.telephoneHref}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-medical-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-medical-800"
                  >
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    <span>Call {config.telephoneDisplay}</span>
                  </a>
                  <Link
                    to="/services"
                    className="inline-flex min-h-[44px] items-center rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50"
                  >
                    Manage Services
                  </Link>
                </div>
              </div>
            </div>
          ) : (
            <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {config.services.slice(0, 6).map((service, index) => (
                <div
                  key={service.id}
                  className="rounded-xl border border-slate-200 bg-white p-6"
                >
                  <p className="text-xs font-medium text-slate-500">
                    0{index + 1} <span aria-hidden="true">·</span>{' '}
                    {service.confirmedByManagement ? 'Confirmed' : 'Draft for review'}
                  </p>
                  <h3 className="mt-2 text-lg font-bold text-medical-950">{service.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {service.description}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Patient Information Preview */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto grid max-w-[1200px] items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
          <div className="lg:col-span-6">
            <p className="text-sm font-medium text-teal-accent-700">03. Patient Information</p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-medical-950 sm:text-3xl">
              Enquiries, Visits &amp; Privacy Guidance
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Before visiting or submitting an enquiry online, please review our patient guidance
              notes so your request reaches the hospital team appropriately.
            </p>
            <ul className="mt-6 space-y-4 border-t border-slate-200 pt-6 text-sm leading-relaxed text-slate-700">
              <li>
                <span className="font-semibold text-medical-950">Appointment enquiries:</span>{' '}
                Submitting a website enquiry does not confirm an appointment. Hospital staff will
                respond to arrange or verify scheduling.
              </li>
              <li>
                <span className="font-semibold text-medical-950">Sensitive information:</span>{' '}
                Do not share medical histories, diagnoses, test results, or prescriptions through
                ordinary website forms.
              </li>
              <li>
                <span className="font-semibold text-medical-950">Telephone assistance:</span>{' '}
                Call{' '}
                <a
                  href={config.telephoneHref}
                  className="font-semibold tabular-nums text-medical-900 underline-offset-4 hover:underline"
                >
                  {config.telephoneDisplay}
                </a>{' '}
                for direct hospital reception enquiries.
              </li>
            </ul>
            <div className="mt-7">
              <Link
                to="/patient-information"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-medical-950 transition-colors hover:border-medical-700 hover:bg-medical-50"
              >
                <span>Read Patient Information &amp; FAQs</span>
                <ArrowRight className="h-4 w-4 text-teal-accent-600" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <IllustrativeImage
              photo={config.photos.consultation}
              aspectClass="aspect-[4/3]"
            />
          </div>
        </div>
      </section>

      {/* Location & CTA Band */}
      <section className="bg-medical-950 py-16 text-white sm:py-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-sm font-medium text-teal-300">Location &amp; Enquiries</p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Contact Mainframe Hospital in Oribanwa, Lagos
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-200">
                Address: {config.fullAddress}
                <br />
                Telephone: <span className="font-semibold tabular-nums">{config.telephoneDisplay}</span>
              </p>
            </div>
            <div className="flex flex-wrap gap-4 lg:col-span-5 lg:justify-end">
              <a
                href={config.telephoneHref}
                className="inline-flex min-h-[48px] items-center gap-2.5 rounded-lg bg-teal-accent-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-teal-accent-700"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>Call {config.telephoneDisplay}</span>
              </a>
              <Link
                to="/contact"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-lg border border-white/25 bg-white/10 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/20"
              >
                <span>Contact &amp; Map</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
