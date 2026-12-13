import {
  CheckCircle2,
  Clock,
  Edit3,
  MapPin,
  MessageSquare,
  Phone,
  Settings2,
  ShieldAlert,
} from 'lucide-react';
import React, { useState } from 'react';
import { HospitalMap } from '../components/HospitalMap';
import { GOOGLE_MAPS_EXTERNAL_URL } from '../config/hospitalConfig';
import { useHospitalConfig } from '../context/HospitalContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function ContactPage() {
  const { config, updateOperatingHours, updateWhatsappSettings, setReviewDrawerOpen } =
    useHospitalConfig();

  // Operating hours inline edit state
  const [editingHours, setEditingHours] = useState(false);
  const [hoursDraft, setHoursDraft] = useState(config.operatingHours);
  const [hoursConfirmedDraft, setHoursConfirmedDraft] = useState(config.hoursConfirmed);

  // WhatsApp configuration inline toggle state
  const [configuringWa, setConfiguringWa] = useState(false);
  const [waEnabledDraft, setWaEnabledDraft] = useState(config.whatsappEnabled);
  const [waNumberDraft, setWaNumberDraft] = useState(config.whatsappNumber);

  // General enquiry form state
  const [fullName, setFullName] = useState('');
  const [contactDetail, setContactDetail] = useState('');
  const [topic, setTopic] = useState('General Hospital Enquiry');
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [submittedEnquiry, setSubmittedEnquiry] = useState<{
    name: string;
    topic: string;
    contact: string;
  } | null>(null);

  useDocumentTitle(
    'Contact | Mainframe Hospital — Oribanwa, Lagos',
    'Contact Mainframe Hospital at 5/7 Oribanwa Phase 1 Road, off Eputu Town, Lagos 105101. Call 0816 932 3307, view our Google Maps location, or send a general enquiry.'
  );

  const handleSaveHours = (e: React.FormEvent) => {
    e.preventDefault();
    if (!hoursDraft.trim()) return;
    updateOperatingHours(hoursDraft.trim(), hoursConfirmedDraft);
    setEditingHours(false);
  };

  const handleSaveWhatsapp = (e: React.FormEvent) => {
    e.preventDefault();
    updateWhatsappSettings(waEnabledDraft, waNumberDraft);
    setConfiguringWa(false);
  };

  const handleEnquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = fullName.trim();
    const trimmedContact = contactDetail.trim();
    const trimmedMessage = message.trim();

    if (trimmedName.length < 2) {
      setFormError('Please enter your full name.');
      return;
    }

    const looksLikeEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedContact);
    const digitsOnly = trimmedContact.replace(/[^\d]/g, '');
    const looksLikePhone = digitsOnly.length >= 7;

    if (!looksLikeEmail && !looksLikePhone) {
      setFormError('Please provide a valid phone number or email address.');
      return;
    }

    if (trimmedMessage.length < 10) {
      setFormError('Please enter a brief general enquiry (at least 10 characters).');
      return;
    }

    setFormError(null);
    setSubmittedEnquiry({
      name: trimmedName,
      topic,
      contact: trimmedContact,
    });
    setFullName('');
    setContactDetail('');
    setMessage('');
  };

  return (
    <div>
      {/* Page Header */}
      <section className="border-b border-slate-200 bg-slate-50 py-12 sm:py-16">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-medium text-teal-accent-700">Contact</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-medical-950 sm:text-4xl">
            Contact Mainframe Hospital
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600">
            Reach our reception line directly, view our Oribanwa location on Google Maps, or send a
            non-clinical general enquiry.
          </p>
        </div>
      </section>

      {/* Contact Details + Map & Enquiry Split */}
      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto grid max-w-[1200px] gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
          {/* Left Column: Contact Info, Hours, WhatsApp Config */}
          <div className="space-y-6 lg:col-span-5">
            {/* Hospital Contact Card */}
            <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-7">
              <h2 className="text-xl font-bold text-medical-950">{config.name}</h2>
              <div className="mt-4 space-y-4 text-sm text-slate-700">
                <div className="flex items-start gap-3">
                  <MapPin
                    className="mt-0.5 h-5 w-5 shrink-0 text-teal-accent-600"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-semibold text-slate-900">Address</p>
                    <p className="mt-0.5 leading-relaxed text-slate-600">
                      {config.addressLine}
                      <br />
                      {config.cityPostalCountry}
                    </p>
                    <a
                      href={GOOGLE_MAPS_EXTERNAL_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-block text-xs font-semibold text-teal-accent-700 underline-offset-4 hover:underline"
                    >
                      Open address in Google Maps
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3 border-t border-slate-100 pt-4">
                  <Phone
                    className="mt-0.5 h-5 w-5 shrink-0 text-teal-accent-600"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-semibold text-slate-900">Telephone</p>
                    <p className="mt-0.5 text-base font-bold tabular-nums text-medical-950">
                      {config.telephoneDisplay}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-3">
                <a
                  href={config.telephoneHref}
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-lg bg-medical-900 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-medical-800"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>Call {config.telephoneDisplay} Now</span>
                </a>

                {config.whatsappEnabled && (
                  <a
                    href={`https://wa.me/${config.whatsappNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-lg border border-emerald-700 bg-emerald-700 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-emerald-800"
                  >
                    <MessageSquare className="h-4 w-4" aria-hidden="true" />
                    <span>Message on WhatsApp</span>
                  </a>
                )}
              </div>
            </div>

            {/* Editable Operating Hours Card */}
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-6">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-sm font-bold text-medical-950">
                  <Clock className="h-4 w-4 text-teal-accent-600" aria-hidden="true" />
                  <span>Operating Hours</span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setHoursDraft(config.operatingHours);
                    setHoursConfirmedDraft(config.hoursConfirmed);
                    setEditingHours((prev) => !prev);
                  }}
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
                >
                  <Edit3 className="h-3.5 w-3.5 text-teal-accent-600" aria-hidden="true" />
                  <span>{editingHours ? 'Cancel' : 'Edit Hours'}</span>
                </button>
              </div>

              {!editingHours ? (
                <div className="mt-3">
                  <p className="text-base font-bold text-slate-900">{config.operatingHours}</p>
                  <p className="mt-1 text-xs font-medium text-amber-800">
                    {config.hoursConfirmed ? (
                      <span className="text-emerald-800">Confirmed by hospital management</span>
                    ) : (
                      <span>
                        Listed hours pending management confirmation before publication.
                      </span>
                    )}
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSaveHours} className="mt-4 space-y-3">
                  <div>
                    <label htmlFor="contact-hours" className="block text-xs font-medium text-slate-700">
                      Hours Display Text
                    </label>
                    <input
                      id="contact-hours"
                      type="text"
                      value={hoursDraft}
                      onChange={(e) => setHoursDraft(e.target.value)}
                      className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-medical-700 focus:outline-none"
                    />
                  </div>
                  <label className="flex items-center gap-2 text-xs text-slate-700">
                    <input
                      type="checkbox"
                      checked={hoursConfirmedDraft}
                      onChange={(e) => setHoursConfirmedDraft(e.target.checked)}
                      className="h-4 w-4 rounded border-slate-300 text-medical-900"
                    />
                    <span>Mark operating hours as confirmed by management</span>
                  </label>
                  <button
                    type="submit"
                    className="min-h-[38px] rounded-lg bg-medical-900 px-4 py-2 text-xs font-semibold text-white hover:bg-medical-800"
                  >
                    Save Hours
                  </button>
                </form>
              )}
            </div>

            {/* Configurable WhatsApp Status Card */}
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-6">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-sm font-bold text-medical-950">
                  <MessageSquare className="h-4 w-4 text-teal-accent-600" aria-hidden="true" />
                  <span>WhatsApp Configuration</span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setWaEnabledDraft(config.whatsappEnabled);
                    setWaNumberDraft(config.whatsappNumber);
                    setConfiguringWa((prev) => !prev);
                  }}
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
                >
                  <Settings2 className="h-3.5 w-3.5 text-teal-accent-600" aria-hidden="true" />
                  <span>{configuringWa ? 'Close' : 'Configure'}</span>
                </button>
              </div>

              {!configuringWa ? (
                <div className="mt-3 text-xs leading-relaxed text-slate-600">
                  {config.whatsappEnabled ? (
                    <p className="font-medium text-emerald-800">
                      WhatsApp button is active for +{config.whatsappNumber}.
                    </p>
                  ) : (
                    <p>
                      WhatsApp button is currently inactive. Management must confirm whether{' '}
                      <span className="font-semibold tabular-nums">{config.telephoneDisplay}</span>{' '}
                      supports WhatsApp before activating it.
                    </p>
                  )}
                </div>
              ) : (
                <form onSubmit={handleSaveWhatsapp} className="mt-4 space-y-3">
                  <label className="flex items-center gap-2 text-xs font-medium text-slate-700">
                    <input
                      type="checkbox"
                      checked={waEnabledDraft}
                      onChange={(e) => setWaEnabledDraft(e.target.checked)}
                      className="h-4 w-4 rounded border-slate-300 text-medical-900"
                    />
                    <span>Confirm WhatsApp is active &amp; display button</span>
                  </label>
                  <div>
                    <label htmlFor="contact-wa-num" className="block text-xs font-medium text-slate-700">
                      WhatsApp Number (international digits)
                    </label>
                    <input
                      id="contact-wa-num"
                      type="text"
                      value={waNumberDraft}
                      onChange={(e) => setWaNumberDraft(e.target.value)}
                      className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 font-mono text-sm text-slate-900 focus:border-medical-700 focus:outline-none"
                    />
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="submit"
                      className="min-h-[38px] rounded-lg bg-medical-900 px-4 py-2 text-xs font-semibold text-white hover:bg-medical-800"
                    >
                      Apply WhatsApp Setting
                    </button>
                    <button
                      type="button"
                      onClick={() => setReviewDrawerOpen(true)}
                      className="min-h-[38px] rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-100"
                    >
                      All Review Settings
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>

          {/* Right Column: Google Maps + General Enquiry Form */}
          <div className="space-y-10 lg:col-span-7">
            <div>
              <h2 className="text-xl font-bold text-medical-950">Hospital Location Map</h2>
              <p className="mt-1 text-sm text-slate-600">
                {config.fullAddress}
              </p>
              <div className="mt-4">
                <HospitalMap
                  hospitalName={config.name}
                  hospitalAddress={config.fullAddress}
                />
              </div>
            </div>

            {/* General Enquiry Form */}
            <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
              <h2 className="text-xl font-bold text-medical-950">General Enquiry Form</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Use this form for general contact, directions, or non-clinical appointment
                enquiries.
              </p>

              <div className="mt-4 flex items-start gap-3 rounded-lg border border-amber-200 bg-amber-50 p-4 text-xs leading-relaxed text-amber-950">
                <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-800" aria-hidden="true" />
                <p>
                  <strong>Important:</strong> Submitting an enquiry does not confirm an appointment.
                  Please do not submit medical histories, diagnoses, symptoms, or prescription
                  details through this form.
                </p>
              </div>

              {submittedEnquiry ? (
                <div className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50 p-6">
                  <div className="flex items-center gap-2 text-base font-bold text-emerald-950">
                    <CheckCircle2 className="h-5 w-5 text-emerald-700" aria-hidden="true" />
                    <span>Enquiry Preview Recorded</span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-emerald-900">
                    Thank you, {submittedEnquiry.name}. Your preview enquiry regarding{' '}
                    <strong>{submittedEnquiry.topic}</strong> ({submittedEnquiry.contact}) has been
                    validated. Note: This is a static website preview—for immediate assistance,
                    please telephone{' '}
                    <a
                      href={config.telephoneHref}
                      className="font-semibold underline underline-offset-4"
                    >
                      {config.telephoneDisplay}
                    </a>
                    . Submitting an enquiry does not confirm an appointment.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmittedEnquiry(null)}
                    className="mt-4 min-h-[40px] rounded-lg border border-emerald-700 bg-white px-4 py-2 text-xs font-semibold text-emerald-900 hover:bg-emerald-100"
                  >
                    Send Another Enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleEnquirySubmit} noValidate className="mt-6 space-y-4">
                  {formError && (
                    <div
                      role="alert"
                      className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-900"
                    >
                      {formError}
                    </div>
                  )}

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="enquiry-name"
                        className="block text-xs font-semibold text-slate-700"
                      >
                        Full Name
                      </label>
                      <input
                        id="enquiry-name"
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Your full name"
                        className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-medical-700 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="enquiry-contact"
                        className="block text-xs font-semibold text-slate-700"
                      >
                        Phone Number or Email
                      </label>
                      <input
                        id="enquiry-contact"
                        type="text"
                        required
                        value={contactDetail}
                        onChange={(e) => setContactDetail(e.target.value)}
                        placeholder="e.g., 0800 000 0000 or name@example.com"
                        className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-medical-700 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-topic"
                      className="block text-xs font-semibold text-slate-700"
                    >
                      Enquiry Topic
                    </label>
                    <select
                      id="enquiry-topic"
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-medical-700 focus:outline-none"
                    >
                      <option value="General Hospital Enquiry">General Hospital Enquiry</option>
                      <option value="Directions & Visiting Information">
                        Directions &amp; Visiting Information
                      </option>
                      <option value="Appointment Availability Enquiry">
                        Appointment Availability Enquiry (Not Confirmed Online)
                      </option>
                      <option value="Administrative / Management Contact">
                        Administrative / Management Contact
                      </option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-message"
                      className="block text-xs font-semibold text-slate-700"
                    >
                      General Message (No Sensitive Medical Details)
                    </label>
                    <textarea
                      id="enquiry-message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Write your general question here without including symptoms, diagnoses, or prescriptions."
                      className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-medical-700 focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex min-h-[48px] items-center justify-center rounded-lg bg-medical-900 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-medical-800"
                  >
                    Submit General Enquiry
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
