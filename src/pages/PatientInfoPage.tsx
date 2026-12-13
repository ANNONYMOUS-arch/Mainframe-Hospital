import {
  AlertCircle,
  ChevronDown,
  ExternalLink,
  MapPin,
  Phone,
  ShieldAlert,
} from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { GOOGLE_MAPS_EXTERNAL_URL } from '../config/hospitalConfig';
import { useHospitalConfig } from '../context/HospitalContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export function PatientInfoPage() {
  const { config } = useHospitalConfig();
  const [openFaqId, setOpenFaqId] = useState<string>('location');

  useDocumentTitle(
    'Patient Information | Mainframe Hospital — Oribanwa, Lagos',
    'Patient enquiry instructions, location details, appointment policy, and FAQs for Mainframe Hospital in Oribanwa, Lagos.'
  );

  const faqs: FaqItem[] = [
    {
      id: 'location',
      question: 'Where is Mainframe Hospital located?',
      answer: `Mainframe Hospital is located at ${config.fullAddress}. You can view directions on the Contact page or open the address directly in Google Maps.`,
    },
    {
      id: 'contact',
      question: 'How do I contact the hospital for general enquiries?',
      answer: `You can telephone the hospital directly on ${config.telephoneDisplay} or submit a general contact request through the enquiry form on our Contact page.`,
    },
    {
      id: 'appointments',
      question: 'Does submitting an appointment enquiry online confirm my appointment?',
      answer:
        'No. Submitting an appointment enquiry via this website does not confirm an appointment. All appointment requests must be verified and confirmed directly by Mainframe Hospital staff.',
    },
    {
      id: 'sensitive-info',
      question: 'Should I include medical histories or diagnoses in the online enquiry form?',
      answer:
        'No. Please do not submit medical histories, symptoms, diagnoses, test results, or prescription details through an ordinary website form. Keep online enquiries limited to general contact and scheduling questions, or speak with reception by telephone.',
    },
    {
      id: 'hours',
      question: 'What are Mainframe Hospital’s operating hours?',
      answer: `The hospital’s public listing states "${config.operatingHours}". ${
        config.hoursConfirmed
          ? 'These hours have been confirmed by management.'
          : 'This listing is currently marked as pending confirmation by hospital management—please call 0816 932 3307 to verify before travelling.'
      }`,
    },
    {
      id: 'services-team',
      question: 'Why are specific medical services and doctor names not listed yet?',
      answer:
        'This website preview intentionally omits unconfirmed service lists and clinician rosters so visitors never receive inaccurate or assumed medical information. Official lists will appear once supplied and approved by Mainframe Hospital management.',
    },
  ];

  return (
    <div>
      {/* Page Header */}
      <section className="border-b border-slate-200 bg-slate-50 py-12 sm:py-16">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-medium text-teal-accent-700">Patient Information</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-medical-950 sm:text-4xl">
            Enquiries, Location &amp; Patient Guidance
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600">
            Clear guidance on contacting Mainframe Hospital, finding our Oribanwa facility, and
            protecting your personal health information when making enquiries online.
          </p>
        </div>
      </section>

      {/* Core Patient Information Grid */}
      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto grid max-w-[1200px] gap-6 px-4 sm:px-6 md:grid-cols-2 lg:px-8">
          {/* General Patient Enquiries */}
          <article className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
            <div className="flex items-center gap-2.5 text-sm font-semibold text-medical-950">
              <Phone className="h-5 w-5 text-teal-accent-600" aria-hidden="true" />
              <span>01. General Patient Enquiries</span>
            </div>
            <h2 className="mt-3 text-xl font-bold text-medical-950">How to Contact the Hospital</h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              For general hospital information, visiting guidance, or enquiry follow-up, please
              contact reception directly by telephone on{' '}
              <a
                href={config.telephoneHref}
                className="font-semibold tabular-nums text-medical-900 underline-offset-4 hover:underline"
              >
                {config.telephoneDisplay}
              </a>
              .
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={config.telephoneHref}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-medical-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-medical-800"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>Call {config.telephoneDisplay}</span>
              </a>
              <Link
                to="/contact"
                className="inline-flex min-h-[44px] items-center rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-semibold text-medical-950 hover:bg-slate-50"
              >
                Open Enquiry Form
              </Link>
            </div>
          </article>

          {/* Location Information */}
          <article className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
            <div className="flex items-center gap-2.5 text-sm font-semibold text-medical-950">
              <MapPin className="h-5 w-5 text-teal-accent-600" aria-hidden="true" />
              <span>02. Location Information</span>
            </div>
            <h2 className="mt-3 text-xl font-bold text-medical-950">Finding Mainframe Hospital</h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              {config.name}
              <br />
              {config.addressLine}
              <br />
              {config.cityPostalCountry}
            </p>
            <p className="mt-3 text-xs text-slate-500">
              Listed operating hours: {config.operatingHours}{' '}
              ({config.hoursConfirmed ? 'Confirmed by management' : 'Pending management confirmation'})
            </p>
            <div className="mt-5 flex flex-wrap gap-4">
              <Link
                to="/contact"
                className="inline-flex min-h-[40px] items-center text-sm font-semibold text-medical-900 underline-offset-4 hover:underline"
              >
                View Interactive Map
              </Link>
              <a
                href={GOOGLE_MAPS_EXTERNAL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-teal-accent-700 underline-offset-4 hover:underline"
              >
                <span>Open in Google Maps</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </article>

          {/* Appointment Enquiry Instructions */}
          <article className="rounded-xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex items-center gap-2.5 text-sm font-semibold text-medical-950">
              <AlertCircle className="h-5 w-5 text-amber-700" aria-hidden="true" />
              <span>03. Appointment Enquiry Instructions</span>
            </div>
            <h2 className="mt-3 text-xl font-bold text-medical-950">
              Enquiries Do Not Confirm Appointments
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-700">
              You may call {config.telephoneDisplay} or use the Contact page form to ask about
              scheduling availability. Please note clearly that{' '}
              <strong className="font-semibold text-medical-950">
                submitting an appointment enquiry does not confirm an appointment
              </strong>
              . A booking is only valid once confirmed directly by Mainframe Hospital staff.
            </p>
          </article>

          {/* Sensitive Health Data Notice */}
          <article className="rounded-xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex items-center gap-2.5 text-sm font-semibold text-medical-950">
              <ShieldAlert className="h-5 w-5 text-medical-900" aria-hidden="true" />
              <span>04. Online Privacy &amp; Health Information</span>
            </div>
            <h2 className="mt-3 text-xl font-bold text-medical-950">
              Do Not Submit Sensitive Clinical Details Online
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-700">
              To protect your privacy, this website does not collect medical histories, diagnoses,
              symptoms, laboratory results, or prescriptions. Please keep website messages strictly
              to general contact details and non-clinical questions.
            </p>
          </article>
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section className="border-t border-slate-200 bg-slate-50 py-14 sm:py-16">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-teal-accent-700">Frequently Asked Questions</p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-medical-950 sm:text-3xl">
              Common Patient &amp; Visitor Questions
            </h2>
          </div>

          <div className="mt-8 divide-y divide-slate-200 overflow-hidden rounded-xl border border-slate-200 bg-white">
            {faqs.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div key={faq.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqId(isOpen ? '' : faq.id)}
                    className="flex w-full min-h-[56px] items-center justify-between gap-4 px-6 py-4 text-left transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-medical-700"
                  >
                    <span className="text-base font-semibold text-medical-950">{faq.question}</span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-slate-500 transition-transform duration-150 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-sm leading-relaxed text-slate-600">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
