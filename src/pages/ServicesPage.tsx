import { Edit3, Info, Phone, Plus, Trash2 } from 'lucide-react';
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { IllustrativeImage } from '../components/IllustrativeImage';
import { MedicalServiceItem } from '../config/hospitalConfig';
import { useHospitalConfig } from '../context/HospitalContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function ServicesPage() {
  const { config, addService, updateService, removeService } = useHospitalConfig();
  const [editorOpen, setEditorOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [availabilityNote, setAvailabilityNote] = useState('');
  const [confirmedByManagement, setConfirmedByManagement] = useState(false);

  useDocumentTitle(
    'Medical Services | Mainframe Hospital — Oribanwa, Lagos',
    'View official medical services status for Mainframe Hospital in Oribanwa, Lagos, or contact 0816 932 3307 for current service availability.'
  );

  const resetForm = () => {
    setEditingId(null);
    setTitle('');
    setDescription('');
    setAvailabilityNote('');
    setConfirmedByManagement(false);
  };

  const startEditing = (service: MedicalServiceItem) => {
    setEditorOpen(true);
    setEditingId(service.id);
    setTitle(service.title);
    setDescription(service.description);
    setAvailabilityNote(service.availabilityNote);
    setConfirmedByManagement(service.confirmedByManagement);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) return;

    if (editingId) {
      updateService(editingId, {
        title: title.trim(),
        description: description.trim(),
        availabilityNote: availabilityNote.trim(),
        confirmedByManagement,
      });
    } else {
      addService({
        title: title.trim(),
        description: description.trim(),
        availabilityNote: availabilityNote.trim(),
        confirmedByManagement,
      });
    }
    resetForm();
  };

  return (
    <div>
      {/* Page Header */}
      <section className="border-b border-slate-200 bg-slate-50 py-12 sm:py-16">
        <div className="mx-auto flex max-w-[1200px] flex-col justify-between gap-6 px-4 sm:px-6 lg:flex-row lg:items-end lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-teal-accent-700">Medical Services</p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-medical-950 sm:text-4xl">
              Medical Services &amp; Clinical Directory
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Mainframe Hospital publishes only management-confirmed medical services. Please call
              the hospital directly for current clinical service availability.
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              setEditorOpen((prev) => !prev);
              if (editorOpen) resetForm();
            }}
            className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-medical-950 transition-colors hover:border-medical-700 hover:bg-medical-50"
          >
            <Plus className="h-4 w-4 text-teal-accent-600" aria-hidden="true" />
            <span>{editorOpen ? 'Close Service Editor' : 'Add / Edit Services (Management)'}</span>
          </button>
        </div>
      </section>

      {/* Management Editor Drawer/Inline Section */}
      {editorOpen && (
        <section className="border-b border-slate-200 bg-medical-50/60 py-10">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
            <form
              onSubmit={handleSubmit}
              className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8"
            >
              <h2 className="text-lg font-bold text-medical-950">
                {editingId ? 'Edit Medical Service Entry' : 'Add Confirmed Medical Service'}
              </h2>
              <p className="mt-1 text-xs text-slate-600">
                Entries added here appear immediately in this preview and are saved locally in your
                browser so management can review the layout.
              </p>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="service-title"
                    className="block text-xs font-semibold text-slate-700"
                  >
                    Service or Department Name
                  </label>
                  <input
                    id="service-title"
                    type="text"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Enter confirmed department or service name"
                    className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-medical-700 focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="service-availability"
                    className="block text-xs font-semibold text-slate-700"
                  >
                    Availability / Enquiry Note (Optional)
                  </label>
                  <input
                    id="service-availability"
                    type="text"
                    value={availabilityNote}
                    onChange={(e) => setAvailabilityNote(e.target.value)}
                    placeholder="e.g., By prior telephone enquiry"
                    className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-medical-700 focus:outline-none"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="service-desc"
                    className="block text-xs font-semibold text-slate-700"
                  >
                    Official Description
                  </label>
                  <textarea
                    id="service-desc"
                    rows={3}
                    required
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Provide clear, accurate information approved by hospital leadership."
                    className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-medical-700 focus:outline-none"
                  />
                </div>
              </div>

              <label className="mt-4 flex items-center gap-2.5 text-sm text-slate-700">
                <input
                  type="checkbox"
                  checked={confirmedByManagement}
                  onChange={(e) => setConfirmedByManagement(e.target.checked)}
                  className="h-4 w-4 rounded border-slate-300 text-medical-900"
                />
                <span>Confirmed by Mainframe Hospital management</span>
              </label>

              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="submit"
                  className="min-h-[44px] rounded-lg bg-medical-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-medical-800"
                >
                  {editingId ? 'Update Service' : 'Add Service to Preview'}
                </button>
                {editingId && (
                  <button
                    type="button"
                    onClick={resetForm}
                    className="min-h-[44px] rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
                  >
                    Cancel Edit
                  </button>
                )}
              </div>
            </form>
          </div>
        </section>
      )}

      {/* Services Content or Official Empty State */}
      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          {config.services.length === 0 ? (
            <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-8 sm:p-10 lg:col-span-7">
                <div className="flex items-center gap-2.5 text-sm font-semibold text-medical-950">
                  <Info className="h-5 w-5 text-teal-accent-600" aria-hidden="true" />
                  <span>Current Medical Services Information</span>
                </div>
                <h2 className="mt-4 text-2xl font-bold tracking-tight text-medical-950">
                  Contact Mainframe Hospital for Current Medical Services
                </h2>
                <p className="mt-4 text-base leading-relaxed text-slate-600">
                  The official list of medical services, clinical departments, and specialist
                  consultations for Mainframe Hospital is currently awaiting management confirmation
                  before publication.
                </p>
                <p className="mt-3 text-base leading-relaxed text-slate-600">
                  Please telephone{' '}
                  <a
                    href={config.telephoneHref}
                    className="font-semibold tabular-nums text-medical-900 underline-offset-4 hover:underline"
                  >
                    {config.telephoneDisplay}
                  </a>{' '}
                  or send a general enquiry to confirm whether the specific care or consultation you
                  are enquiring about is currently offered.
                </p>

                <div className="mt-7 flex flex-wrap gap-4">
                  <a
                    href={config.telephoneHref}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-medical-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-medical-800"
                  >
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    <span>Call {config.telephoneDisplay}</span>
                  </a>
                  <Link
                    to="/contact"
                    className="inline-flex min-h-[44px] items-center rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-medical-950 transition-colors hover:bg-slate-100"
                  >
                    Send General Enquiry
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-5">
                <IllustrativeImage
                  photo={config.photos.consultation}
                  aspectClass="aspect-[4/3]"
                />
              </div>
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {config.services.map((service, index) => (
                <article
                  key={service.id}
                  className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                      <span>
                        0{index + 1} <span aria-hidden="true">·</span>{' '}
                        {service.confirmedByManagement ? (
                          <span className="font-medium text-emerald-800">Confirmed</span>
                        ) : (
                          <span className="font-medium text-amber-800">Pending confirmation</span>
                        )}
                      </span>
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => startEditing(service)}
                          aria-label={`Edit ${service.title}`}
                          className="rounded p-1.5 text-slate-500 hover:bg-slate-100 hover:text-medical-900"
                        >
                          <Edit3 className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => removeService(service.id)}
                          aria-label={`Remove ${service.title}`}
                          className="rounded p-1.5 text-slate-500 hover:bg-red-50 hover:text-red-700"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                    <h2 className="mt-3 text-xl font-bold text-medical-950">{service.title}</h2>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                      {service.description}
                    </p>
                  </div>

                  {service.availabilityNote && (
                    <p className="mt-5 border-t border-slate-100 pt-3 text-xs font-medium text-slate-500">
                      {service.availabilityNote}
                    </p>
                  )}
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
