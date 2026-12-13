import { CheckCircle2, Edit3, Info, Phone } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { IllustrativeImage } from '../components/IllustrativeImage';
import { useHospitalConfig } from '../context/HospitalContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function AboutPage() {
  const { config, updateAboutSection } = useHospitalConfig();
  const [editingField, setEditingField] = useState<
    null | 'carePhilosophy' | 'mission' | 'vision' | 'facilities'
  >(null);
  const [draftText, setDraftText] = useState('');

  useDocumentTitle(
    'About Us | Mainframe Hospital — Oribanwa, Lagos',
    'Learn about Mainframe Hospital at 5/7 Oribanwa Phase 1 Road, off Eputu Town, Lagos 105101, including hospital profile and editable management placeholders.'
  );

  const startEdit = (
    field: 'carePhilosophy' | 'mission' | 'vision' | 'facilities',
    currentValue: string
  ) => {
    setEditingField(field);
    setDraftText(currentValue);
  };

  const saveEdit = () => {
    if (!editingField) return;
    if (editingField === 'carePhilosophy') {
      updateAboutSection({ carePhilosophy: draftText, carePhilosophyConfirmed: true });
    } else if (editingField === 'mission') {
      updateAboutSection({ missionStatement: draftText, missionConfirmed: true });
    } else if (editingField === 'vision') {
      updateAboutSection({ visionStatement: draftText, visionConfirmed: true });
    } else if (editingField === 'facilities') {
      updateAboutSection({ facilitiesNote: draftText, facilitiesConfirmed: true });
    }
    setEditingField(null);
  };

  return (
    <div>
      {/* Page Header */}
      <section className="border-b border-slate-200 bg-slate-50 py-12 sm:py-16">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-medium text-teal-accent-700">About Us</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-medical-950 sm:text-4xl">
            About Mainframe Hospital
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600">
            Official hospital profile and editable leadership statements prepared for Mainframe
            Hospital management review prior to public launch.
          </p>
        </div>
      </section>

      {/* Introduction & Verified Hospital Profile */}
      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto grid max-w-[1200px] gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
          <div className="lg:col-span-7">
            <h2 className="text-2xl font-bold tracking-tight text-medical-950">
              Hospital Introduction &amp; Verified Profile
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Mainframe Hospital is located at {config.fullAddress}. Visitors and community members
              can reach the hospital directly by telephone on{' '}
              <a
                href={config.telephoneHref}
                className="font-semibold tabular-nums text-medical-900 underline-offset-4 hover:underline"
              >
                {config.telephoneDisplay}
              </a>
              .
            </p>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              In accordance with strict accuracy standards, this website preview does not invent
              founding dates, ownership records, institutional history, or unverified medical
              achievements. Management may supply or edit official background details at any time
              before publication.
            </p>

            <dl className="mt-8 grid gap-4 border-t border-slate-200 pt-6 sm:grid-cols-2">
              <div>
                <dt className="text-xs font-medium text-slate-500">Registered Name</dt>
                <dd className="mt-1 text-sm font-semibold text-medical-950">{config.name}</dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-slate-500">Telephone</dt>
                <dd className="mt-1 text-sm font-semibold tabular-nums text-medical-950">
                  <a href={config.telephoneHref} className="hover:underline">
                    {config.telephoneDisplay}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-slate-500">Location</dt>
                <dd className="mt-1 text-sm text-slate-800">{config.fullAddress}</dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-slate-500">Public Listing Details</dt>
                <dd className="mt-1 text-sm text-slate-800">
                  {config.googleRating} rating ({config.googleReviewCount} Google reviews) ·{' '}
                  {config.operatingHours}{' '}
                  <span className="text-xs text-amber-800">
                    ({config.hoursConfirmed ? 'Confirmed' : 'Pending confirmation'})
                  </span>
                </dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-5">
            <IllustrativeImage
              photo={config.photos.exterior}
              aspectClass="aspect-[4/3]"
            />
          </div>
        </div>
      </section>

      {/* Patient Care Philosophy */}
      <section className="border-y border-slate-200 bg-slate-50 py-14 sm:py-16">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                  {config.about.carePhilosophyConfirmed ? (
                    <span className="inline-flex items-center gap-1.5 text-emerald-800">
                      <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                      <span>Confirmed by management</span>
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 text-amber-800">
                      <Info className="h-4 w-4" aria-hidden="true" />
                      <span>Editable placeholder · Pending management confirmation</span>
                    </span>
                  )}
                </div>
                <h2 className="mt-2 text-2xl font-bold tracking-tight text-medical-950">
                  Patient Care Philosophy
                </h2>
              </div>
              <button
                type="button"
                onClick={() => startEdit('carePhilosophy', config.about.carePhilosophy)}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                <Edit3 className="h-3.5 w-3.5 text-teal-accent-600" aria-hidden="true" />
                <span>Edit Placeholder</span>
              </button>
            </div>

            {editingField === 'carePhilosophy' ? (
              <div className="mt-4 space-y-3">
                <textarea
                  rows={4}
                  value={draftText}
                  onChange={(e) => setDraftText(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 p-3 text-sm text-slate-900 focus:border-medical-700 focus:outline-none"
                />
                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={saveEdit}
                    className="min-h-[40px] rounded-lg bg-medical-900 px-4 py-2 text-xs font-semibold text-white hover:bg-medical-800"
                  >
                    Save &amp; Confirm
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditingField(null)}
                    className="min-h-[40px] rounded-lg border border-slate-300 px-4 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-700">
                {config.about.carePhilosophy}
              </p>
            )}
          </div>
        </div>
      </section>

      {/* Facilities Overview */}
      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto grid max-w-[1200px] items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
          <div className="lg:col-span-6">
            <IllustrativeImage
              photo={config.photos.corridor}
              aspectClass="aspect-video"
            />
          </div>

          <div className="lg:col-span-6">
            <div className="flex items-center justify-between gap-4">
              <p className="text-xs font-medium text-amber-800">
                {config.about.facilitiesConfirmed
                  ? 'Confirmed by management'
                  : 'Facilities overview · Pending management confirmation'}
              </p>
              <button
                type="button"
                onClick={() => startEdit('facilities', config.about.facilitiesNote)}
                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                <Edit3 className="h-3.5 w-3.5 text-teal-accent-600" aria-hidden="true" />
                <span>Edit</span>
              </button>
            </div>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-medical-950">
              Facilities Overview
            </h2>

            {editingField === 'facilities' ? (
              <div className="mt-4 space-y-3">
                <textarea
                  rows={4}
                  value={draftText}
                  onChange={(e) => setDraftText(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 p-3 text-sm text-slate-900 focus:border-medical-700 focus:outline-none"
                />
                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={saveEdit}
                    className="min-h-[40px] rounded-lg bg-medical-900 px-4 py-2 text-xs font-semibold text-white hover:bg-medical-800"
                  >
                    Save &amp; Confirm
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditingField(null)}
                    className="min-h-[40px] rounded-lg border border-slate-300 px-4 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                {config.about.facilitiesNote}
              </p>
            )}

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
                className="inline-flex min-h-[44px] items-center rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-semibold text-medical-950 hover:bg-slate-50"
              >
                Contact Facility
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Mission and Vision */}
      <section className="border-t border-slate-200 bg-slate-50 py-14 sm:py-16">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-bold tracking-tight text-medical-950">
              Mission &amp; Vision
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Placeholder fields below are provided for Mainframe Hospital leadership to enter or
              approve official statements before publishing.
            </p>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {/* Mission */}
            <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
              <div className="flex items-center justify-between gap-3">
                <span className="text-xs font-medium text-slate-500">
                  Mission ·{' '}
                  {config.about.missionConfirmed ? (
                    <span className="text-emerald-800">Confirmed</span>
                  ) : (
                    <span className="text-amber-800">Placeholder for management</span>
                  )}
                </span>
                <button
                  type="button"
                  onClick={() => startEdit('mission', config.about.missionStatement)}
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                >
                  <Edit3 className="h-3.5 w-3.5 text-teal-accent-600" aria-hidden="true" />
                  <span>Edit</span>
                </button>
              </div>
              <h3 className="mt-3 text-xl font-bold text-medical-950">Our Mission</h3>

              {editingField === 'mission' ? (
                <div className="mt-4 space-y-3">
                  <textarea
                    rows={3}
                    value={draftText}
                    onChange={(e) => setDraftText(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 p-3 text-sm text-slate-900 focus:border-medical-700 focus:outline-none"
                  />
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={saveEdit}
                      className="min-h-[38px] rounded-lg bg-medical-900 px-4 py-2 text-xs font-semibold text-white hover:bg-medical-800"
                    >
                      Save
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditingField(null)}
                      className="min-h-[38px] rounded-lg border border-slate-300 px-4 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <p className="mt-3 text-base leading-relaxed text-slate-600">
                  {config.about.missionStatement}
                </p>
              )}
            </div>

            {/* Vision */}
            <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
              <div className="flex items-center justify-between gap-3">
                <span className="text-xs font-medium text-slate-500">
                  Vision ·{' '}
                  {config.about.visionConfirmed ? (
                    <span className="text-emerald-800">Confirmed</span>
                  ) : (
                    <span className="text-amber-800">Placeholder for management</span>
                  )}
                </span>
                <button
                  type="button"
                  onClick={() => startEdit('vision', config.about.visionStatement)}
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                >
                  <Edit3 className="h-3.5 w-3.5 text-teal-accent-600" aria-hidden="true" />
                  <span>Edit</span>
                </button>
              </div>
              <h3 className="mt-3 text-xl font-bold text-medical-950">Our Vision</h3>

              {editingField === 'vision' ? (
                <div className="mt-4 space-y-3">
                  <textarea
                    rows={3}
                    value={draftText}
                    onChange={(e) => setDraftText(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 p-3 text-sm text-slate-900 focus:border-medical-700 focus:outline-none"
                  />
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={saveEdit}
                      className="min-h-[38px] rounded-lg bg-medical-900 px-4 py-2 text-xs font-semibold text-white hover:bg-medical-800"
                    >
                      Save
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditingField(null)}
                      className="min-h-[38px] rounded-lg border border-slate-300 px-4 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <p className="mt-3 text-base leading-relaxed text-slate-600">
                  {config.about.visionStatement}
                </p>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
