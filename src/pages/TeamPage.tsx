import { Edit3, Phone, Plus, Trash2, Users } from 'lucide-react';
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { IllustrativeImage } from '../components/IllustrativeImage';
import { TeamMemberItem } from '../config/hospitalConfig';
import { useHospitalConfig } from '../context/HospitalContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function TeamPage() {
  const { config, addTeamMember, updateTeamMember, removeTeamMember } = useHospitalConfig();
  const [editorOpen, setEditorOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [fullName, setFullName] = useState('');
  const [roleTitle, setRoleTitle] = useState('');
  const [qualifications, setQualifications] = useState('');
  const [registrationNote, setRegistrationNote] = useState('');
  const [confirmedByManagement, setConfirmedByManagement] = useState(false);

  useDocumentTitle(
    'Our Team | Mainframe Hospital — Oribanwa, Lagos',
    'Medical team directory status for Mainframe Hospital in Oribanwa, Lagos. Contact 0816 932 3307 for verified clinician availability.'
  );

  const resetForm = () => {
    setEditingId(null);
    setFullName('');
    setRoleTitle('');
    setQualifications('');
    setRegistrationNote('');
    setConfirmedByManagement(false);
  };

  const startEditing = (member: TeamMemberItem) => {
    setEditorOpen(true);
    setEditingId(member.id);
    setFullName(member.fullName);
    setRoleTitle(member.roleTitle);
    setQualifications(member.qualifications);
    setRegistrationNote(member.registrationNote);
    setConfirmedByManagement(member.confirmedByManagement);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !roleTitle.trim()) return;

    if (editingId) {
      updateTeamMember(editingId, {
        fullName: fullName.trim(),
        roleTitle: roleTitle.trim(),
        qualifications: qualifications.trim(),
        registrationNote: registrationNote.trim(),
        confirmedByManagement,
      });
    } else {
      addTeamMember({
        fullName: fullName.trim(),
        roleTitle: roleTitle.trim(),
        qualifications: qualifications.trim(),
        registrationNote: registrationNote.trim(),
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
            <p className="text-sm font-medium text-teal-accent-700">Medical Team</p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-medical-950 sm:text-4xl">
              Doctors &amp; Healthcare Personnel
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Clinician names, qualifications, and regulatory registration details are published only
              after direct verification by Mainframe Hospital management.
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
            <span>{editorOpen ? 'Close Staff Editor' : 'Add Staff Profile (Management)'}</span>
          </button>
        </div>
      </section>

      {/* Management Staff Editor */}
      {editorOpen && (
        <section className="border-b border-slate-200 bg-medical-50/60 py-10">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
            <form
              onSubmit={handleSubmit}
              className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8"
            >
              <h2 className="text-lg font-bold text-medical-950">
                {editingId ? 'Edit Clinician Profile' : 'Add Verified Staff Profile'}
              </h2>
              <p className="mt-1 text-xs text-slate-600">
                Only add verified personnel details supplied by Mainframe Hospital leadership.
              </p>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="team-name" className="block text-xs font-semibold text-slate-700">
                    Full Name
                  </label>
                  <input
                    id="team-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Verified clinician or staff name"
                    className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-medical-700 focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="team-role" className="block text-xs font-semibold text-slate-700">
                    Official Role / Title
                  </label>
                  <input
                    id="team-role"
                    type="text"
                    required
                    value={roleTitle}
                    onChange={(e) => setRoleTitle(e.target.value)}
                    placeholder="Verified clinical or administrative role"
                    className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-medical-700 focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="team-qual" className="block text-xs font-semibold text-slate-700">
                    Verified Qualifications (Optional)
                  </label>
                  <input
                    id="team-qual"
                    type="text"
                    value={qualifications}
                    onChange={(e) => setQualifications(e.target.value)}
                    placeholder="Supplied academic or clinical credentials"
                    className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-medical-700 focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="team-reg" className="block text-xs font-semibold text-slate-700">
                    Registration / Practice Note (Optional)
                  </label>
                  <input
                    id="team-reg"
                    type="text"
                    value={registrationNote}
                    onChange={(e) => setRegistrationNote(e.target.value)}
                    placeholder="Verified regulatory registration note"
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
                  {editingId ? 'Update Profile' : 'Add Profile to Preview'}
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

      {/* Official Empty State or Supplied Team Directory */}
      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          {config.team.length === 0 ? (
            <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-8 sm:p-10 lg:col-span-7">
                <div className="flex items-center gap-2.5 text-sm font-semibold text-medical-950">
                  <Users className="h-5 w-5 text-teal-accent-600" aria-hidden="true" />
                  <span>Staff Directory Pending Official Supply</span>
                </div>
                <h2 className="mt-4 text-2xl font-bold tracking-tight text-medical-950">
                  Clinician Profiles Will Be Published Upon Management Verification
                </h2>
                <p className="mt-4 text-base leading-relaxed text-slate-600">
                  Mainframe Hospital does not display placeholder doctor names, unverified
                  qualifications, regulatory registration numbers, or stock headshots as actual
                  staff members.
                </p>
                <p className="mt-3 text-base leading-relaxed text-slate-600">
                  Once hospital management supplies the official roster and verified credentials,
                  individual clinician profiles will appear in this directory. In the meantime,
                  please call{' '}
                  <a
                    href={config.telephoneHref}
                    className="font-semibold tabular-nums text-medical-900 underline-offset-4 hover:underline"
                  >
                    {config.telephoneDisplay}
                  </a>{' '}
                  for enquiries regarding attending personnel.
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
                    Contact Hospital
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-5">
                <IllustrativeImage
                  photo={config.photos.team}
                  aspectClass="aspect-[4/3]"
                  captionOverride="Illustrative healthcare photography — does not depict actual Mainframe Hospital employees. Management may replace with verified staff photography prior to publication."
                />
              </div>
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {config.team.map((member) => (
                <article
                  key={member.id}
                  className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                      <span>
                        {member.confirmedByManagement ? (
                          <span className="font-medium text-emerald-800">Confirmed profile</span>
                        ) : (
                          <span className="font-medium text-amber-800">Draft for review</span>
                        )}
                      </span>
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => startEditing(member)}
                          aria-label={`Edit ${member.fullName}`}
                          className="rounded p-1.5 text-slate-500 hover:bg-slate-100 hover:text-medical-900"
                        >
                          <Edit3 className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => removeTeamMember(member.id)}
                          aria-label={`Remove ${member.fullName}`}
                          className="rounded p-1.5 text-slate-500 hover:bg-red-50 hover:text-red-700"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>

                    <h2 className="mt-3 text-xl font-bold text-medical-950">{member.fullName}</h2>
                    <p className="mt-1 text-sm font-semibold text-teal-accent-700">
                      {member.roleTitle}
                    </p>
                    {member.qualifications && (
                      <p className="mt-3 text-sm text-slate-600">{member.qualifications}</p>
                    )}
                  </div>

                  {member.registrationNote && (
                    <p className="mt-4 border-t border-slate-100 pt-3 text-xs text-slate-500">
                      {member.registrationNote}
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
