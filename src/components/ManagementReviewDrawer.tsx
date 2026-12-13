import { Check, Copy, RotateCcw, Upload, X } from 'lucide-react';
import React, { useEffect, useState } from 'react';
import { HospitalPhotoSlot } from '../config/hospitalConfig';
import { useHospitalConfig } from '../context/HospitalContext';

export function ManagementReviewDrawer() {
  const {
    config,
    reviewDrawerOpen,
    setReviewDrawerOpen,
    updateOperatingHours,
    updateWhatsappSettings,
    updateAboutSection,
    replacePhoto,
    resetPhoto,
    resetAllPreviewEdits,
  } = useHospitalConfig();

  const [hoursInput, setHoursInput] = useState(config.operatingHours);
  const [hoursConfirmed, setHoursConfirmed] = useState(config.hoursConfirmed);
  const [waEnabled, setWaEnabled] = useState(config.whatsappEnabled);
  const [waNumber, setWaNumber] = useState(config.whatsappNumber);
  const [copiedJson, setCopiedJson] = useState(false);

  useEffect(() => {
    setHoursInput(config.operatingHours);
    setHoursConfirmed(config.hoursConfirmed);
    setWaEnabled(config.whatsappEnabled);
    setWaNumber(config.whatsappNumber);
  }, [config.operatingHours, config.hoursConfirmed, config.whatsappEnabled, config.whatsappNumber]);

  if (!reviewDrawerOpen) return null;

  const handlePhotoUpload = (
    key: HospitalPhotoSlot['key'],
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        replacePhoto(key, reader.result, false);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleCopyConfig = async () => {
    try {
      await navigator.clipboard.writeText(JSON.stringify(config, null, 2));
      setCopiedJson(true);
      setTimeout(() => setCopiedJson(false), 2500);
    } catch {
      // Clipboard fallback ignored
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-slate-950/50 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="management-drawer-title"
    >
      <div className="flex h-full w-full max-w-xl flex-col bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
          <div>
            <h2 id="management-drawer-title" className="text-lg font-bold text-medical-950">
              Management Review &amp; Configuration
            </h2>
            <p className="text-xs text-slate-500">
              Preview changes are saved locally in this browser for review prior to publishing.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setReviewDrawerOpen(false)}
            aria-label="Close management configuration panel"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 space-y-8 overflow-y-auto px-6 py-6">
          {/* Operating Hours */}
          <section className="space-y-3 border-b border-slate-200 pb-6">
            <h3 className="text-sm font-semibold text-medical-950">
              01. Operating Hours Confirmation
            </h3>
            <p className="text-xs text-slate-600">
              Listed hours currently display as “{config.operatingHours}”. Confirm or update before
              public launch.
            </p>
            <div>
              <label htmlFor="mgmt-hours" className="block text-xs font-medium text-slate-700">
                Operating Hours Text
              </label>
              <input
                id="mgmt-hours"
                type="text"
                value={hoursInput}
                onChange={(e) => setHoursInput(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-medical-700 focus:outline-none"
              />
            </div>
            <label className="flex items-center gap-2.5 text-sm text-slate-700">
              <input
                type="checkbox"
                checked={hoursConfirmed}
                onChange={(e) => setHoursConfirmed(e.target.checked)}
                className="h-4 w-4 rounded border-slate-300 text-medical-900"
              />
              <span>Confirm operating hours are officially verified</span>
            </label>
            <button
              type="button"
              onClick={() => updateOperatingHours(hoursInput, hoursConfirmed)}
              className="inline-flex min-h-[40px] items-center rounded-lg bg-medical-900 px-4 py-2 text-xs font-semibold text-white hover:bg-medical-800"
            >
              Save Operating Hours
            </button>
          </section>

          {/* WhatsApp Configuration */}
          <section className="space-y-3 border-b border-slate-200 pb-6">
            <h3 className="text-sm font-semibold text-medical-950">
              02. WhatsApp Contact Activation
            </h3>
            <p className="text-xs text-slate-600">
              WhatsApp is disabled by default until management confirms that {config.telephoneDisplay}{' '}
              (or a dedicated hospital line) actively receives WhatsApp messages.
            </p>
            <label className="flex items-center gap-2.5 text-sm text-slate-700">
              <input
                type="checkbox"
                checked={waEnabled}
                onChange={(e) => setWaEnabled(e.target.checked)}
                className="h-4 w-4 rounded border-slate-300 text-medical-900"
              />
              <span>Activate WhatsApp button on Contact page</span>
            </label>
            <div>
              <label htmlFor="mgmt-wa" className="block text-xs font-medium text-slate-700">
                International WhatsApp Number (digits only, e.g. 2348169323307)
              </label>
              <input
                id="mgmt-wa"
                type="text"
                value={waNumber}
                onChange={(e) => setWaNumber(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 font-mono text-sm text-slate-900 focus:border-medical-700 focus:outline-none"
              />
            </div>
            <button
              type="button"
              onClick={() => updateWhatsappSettings(waEnabled, waNumber)}
              className="inline-flex min-h-[40px] items-center rounded-lg bg-medical-900 px-4 py-2 text-xs font-semibold text-white hover:bg-medical-800"
            >
              Save WhatsApp Settings
            </button>
          </section>

          {/* About Us Placeholders */}
          <section className="space-y-3 border-b border-slate-200 pb-6">
            <h3 className="text-sm font-semibold text-medical-950">
              03. About Us Draft Statements
            </h3>
            <div>
              <label htmlFor="mgmt-mission" className="block text-xs font-medium text-slate-700">
                Mission Statement
              </label>
              <textarea
                id="mgmt-mission"
                rows={2}
                value={config.about.missionStatement}
                onChange={(e) =>
                  updateAboutSection({ missionStatement: e.target.value, missionConfirmed: true })
                }
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-medical-700 focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="mgmt-vision" className="block text-xs font-medium text-slate-700">
                Vision Statement
              </label>
              <textarea
                id="mgmt-vision"
                rows={2}
                value={config.about.visionStatement}
                onChange={(e) =>
                  updateAboutSection({ visionStatement: e.target.value, visionConfirmed: true })
                }
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-medical-700 focus:outline-none"
              />
            </div>
          </section>

          {/* Photography Replacement */}
          <section className="space-y-4">
            <h3 className="text-sm font-semibold text-medical-950">
              04. Replace Illustrative Photography
            </h3>
            <p className="text-xs text-slate-600">
              Upload genuine Mainframe Hospital photographs to preview them directly across the
              website.
            </p>
            <div className="space-y-3">
              {(Object.keys(config.photos) as HospitalPhotoSlot['key'][]).map((key) => {
                const slot = config.photos[key];
                return (
                  <div
                    key={key}
                    className="flex items-center justify-between gap-3 rounded-lg border border-slate-200 p-3"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-slate-900">{slot.label}</p>
                      <p className="text-xs text-slate-500">
                        {slot.isIllustrative
                          ? 'Illustrative preview image'
                          : 'Verified / uploaded image'}
                      </p>
                    </div>
                    <div className="flex shrink-0 items-center gap-2">
                      <label className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50">
                        <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Upload</span>
                        <input
                          type="file"
                          accept="image/*"
                          className="sr-only"
                          onChange={(e) => handlePhotoUpload(key, e)}
                        />
                      </label>
                      {!slot.isIllustrative && (
                        <button
                          type="button"
                          onClick={() => resetPhoto(key)}
                          className="inline-flex min-h-[36px] items-center rounded-md border border-slate-200 px-2.5 py-1.5 text-xs text-slate-600 hover:bg-slate-50"
                        >
                          Reset
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 bg-slate-50 px-6 py-4">
          <button
            type="button"
            onClick={resetAllPreviewEdits}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-100"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Reset All Edits</span>
          </button>

          <button
            type="button"
            onClick={handleCopyConfig}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-teal-accent-700 px-4 py-2 text-xs font-semibold text-white hover:bg-teal-accent-600"
          >
            {copiedJson ? (
              <>
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Configuration Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Copy JSON Config</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
