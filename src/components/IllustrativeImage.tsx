import { Building2 } from 'lucide-react';
import { useState } from 'react';
import { HospitalPhotoSlot } from '../config/hospitalConfig';

interface IllustrativeImageProps {
  photo: HospitalPhotoSlot;
  className?: string;
  aspectClass?: string;
  showCaption?: boolean;
  captionOverride?: string;
}

export function IllustrativeImage({
  photo,
  className = '',
  aspectClass = 'aspect-video',
  showCaption = true,
  captionOverride,
}: IllustrativeImageProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <figure className={`overflow-hidden ${className}`}>
      <div className={`relative w-full overflow-hidden rounded-xl bg-slate-100 border border-slate-200 ${aspectClass}`}>
        {!hasError ? (
          <img
            src={photo.src}
            alt={photo.alt}
            referrerPolicy="no-referrer"
            loading="lazy"
            onError={() => setHasError(true)}
            className="h-full w-full object-cover transition-transform duration-500 ease-out"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-medical-50 via-slate-50 to-teal-accent-50 p-6 text-center">
            <Building2 className="mb-3 h-9 w-9 text-medical-800/70" aria-hidden="true" />
            <p className="text-sm font-medium text-slate-800">{photo.label}</p>
            <p className="mt-1 max-w-xs text-xs text-slate-500">
              Mainframe Hospital photography slot ready for management upload.
            </p>
          </div>
        )}
      </div>
      {showCaption && (
        <figcaption className="mt-2.5 text-xs leading-relaxed text-slate-500">
          {captionOverride ??
            photo.caption ??
            (photo.isIllustrative
              ? `Illustrative healthcare photography (${photo.label}) — replaceable with official Mainframe Hospital photographs.`
              : `Mainframe Hospital photography (${photo.label}).`)}
        </figcaption>
      )}
    </figure>
  );
}
