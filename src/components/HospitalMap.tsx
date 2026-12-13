import {
  AdvancedMarker,
  APIProvider,
  APILoadingStatus,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useApiLoadingStatus,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import { ExternalLink, MapPin } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { GOOGLE_MAPS_EXTERNAL_URL } from '../config/hospitalConfig';

interface LatLngLiteral {
  lat: number;
  lng: number;
}

interface ResolvedPlace {
  location: LatLngLiteral;
  displayName: string;
  formattedAddress: string;
}

function isQuotaError(err: unknown): boolean {
  const msg = err instanceof Error ? err.message : String(err ?? '');
  return (
    msg.includes('RESOURCE_EXHAUSTED') ||
    msg.includes('OVER_QUERY_LIMIT') ||
    msg.includes('QuotaExceededError') ||
    msg.includes('429')
  );
}

function HospitalMapViewport({
  hospitalName,
  hospitalAddress,
}: {
  hospitalName: string;
  hospitalAddress: string;
}) {
  const placesLib = useMapsLibrary('places');
  const loadingStatus = useApiLoadingStatus();
  const [resolvedPlace, setResolvedPlace] = useState<ResolvedPlace | null>(null);
  const [lookupDone, setLookupDone] = useState(false);
  const [lookupError, setLookupError] = useState<string | null>(null);
  const [infoOpen, setInfoOpen] = useState(true);
  const [markerRef, marker] = useAdvancedMarkerRef();

  const lastFetchedKeyRef = useRef<string | null>(null);
  const inFlightRef = useRef<{ key: string; promise: Promise<void> } | null>(null);

  const searchQuery = `${hospitalName}, ${hospitalAddress}`;

  useEffect(() => {
    if (!placesLib) return;
    if (lastFetchedKeyRef.current === searchQuery) return;

    let cancelled = false;

    const runLookup = async () => {
      if (inFlightRef.current && inFlightRef.current.key === searchQuery) {
        await inFlightRef.current.promise;
        return;
      }

      const promise = (async () => {
        try {
          const { places } = await placesLib.Place.searchByText({
            textQuery: searchQuery,
            fields: ['displayName', 'location', 'formattedAddress'],
            region: 'ng',
            language: 'en',
            maxResultCount: 1,
          });

          if (cancelled) return;
          lastFetchedKeyRef.current = searchQuery;

          const first = places?.[0];
          if (first?.location) {
            const lat =
              typeof first.location.lat === 'function'
                ? first.location.lat()
                : Number(first.location.lat);
            const lng =
              typeof first.location.lng === 'function'
                ? first.location.lng()
                : Number(first.location.lng);

            setResolvedPlace({
              location: { lat, lng },
              displayName: first.displayName || hospitalName,
              formattedAddress: first.formattedAddress || hospitalAddress,
            });
            setLookupError(null);
          } else {
            setLookupError('Exact map pin pending address verification in Google Maps.');
          }
        } catch (err: unknown) {
          if (cancelled) return;
          lastFetchedKeyRef.current = searchQuery;
          if (isQuotaError(err)) {
            window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
          }
          setLookupError('Unable to load interactive map pin at this time.');
        } finally {
          if (!cancelled) {
            setLookupDone(true);
          }
          if (inFlightRef.current?.key === searchQuery) {
            inFlightRef.current = null;
          }
        }
      })();

      inFlightRef.current = { key: searchQuery, promise };
      await promise;
    };

    void runLookup();

    return () => {
      cancelled = true;
    };
  }, [placesLib, searchQuery, hospitalName, hospitalAddress]);

  if (
    loadingStatus === APILoadingStatus.FAILED ||
    loadingStatus === APILoadingStatus.AUTH_FAILURE
  ) {
    return (
      <MapFallbackCard
        hospitalName={hospitalName}
        hospitalAddress={hospitalAddress}
        note="Interactive map preview unavailable. Open Google Maps directly for directions."
      />
    );
  }

  if (!lookupDone) {
    return (
      <div className="flex h-[380px] w-full items-center justify-center rounded-xl border border-slate-200 bg-slate-50 p-6 text-center">
        <div>
          <MapPin className="mx-auto mb-2.5 h-6 w-6 text-teal-accent-600" aria-hidden="true" />
          <p className="text-sm font-medium text-slate-700">Loading Google Maps location...</p>
          <p className="mt-1 text-xs text-slate-500">{hospitalAddress}</p>
        </div>
      </div>
    );
  }

  if (!resolvedPlace) {
    return (
      <MapFallbackCard
        hospitalName={hospitalName}
        hospitalAddress={hospitalAddress}
        note={lookupError ?? 'Open Google Maps directly for directions to Mainframe Hospital.'}
      />
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
      <div className="h-[380px] w-full">
        <GoogleMap
          mapId="DEMO_MAP_ID"
          defaultCenter={resolvedPlace.location}
          defaultZoom={15}
          gestureHandling="cooperative"
          internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
          style={{ width: '100%', height: '100%' }}
        >
          <AdvancedMarker
            ref={markerRef}
            position={resolvedPlace.location}
            title={resolvedPlace.displayName}
            onClick={() => setInfoOpen(true)}
          >
            <Pin background="#0B3359" borderColor="#07223D" glyphColor="#FFFFFF" />
          </AdvancedMarker>

          {infoOpen && marker && (
            <InfoWindow
              anchor={marker}
              maxWidth={260}
              onCloseClick={() => setInfoOpen(false)}
            >
              <div className="p-1 text-slate-900">
                <p className="text-sm font-bold text-medical-950">{hospitalName}</p>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">{hospitalAddress}</p>
              </div>
            </InfoWindow>
          )}
        </GoogleMap>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 bg-slate-50 px-4 py-3 text-xs text-slate-600">
        <span>{hospitalAddress}</span>
        <a
          href={GOOGLE_MAPS_EXTERNAL_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 font-semibold text-medical-900 underline-offset-4 hover:underline"
        >
          <span>Open in Google Maps</span>
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}

function MapFallbackCard({
  hospitalName,
  hospitalAddress,
  note,
}: {
  hospitalName: string;
  hospitalAddress: string;
  note: string;
}) {
  return (
    <div className="flex h-[380px] w-full flex-col items-center justify-center rounded-xl border border-slate-200 bg-slate-50 p-6 text-center">
      <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-medical-50 text-medical-900">
        <MapPin className="h-6 w-6" aria-hidden="true" />
      </div>
      <p className="text-base font-semibold text-medical-950">{hospitalName}</p>
      <p className="mt-1 max-w-md text-sm text-slate-600">{hospitalAddress}</p>
      <p className="mt-2 max-w-md text-xs text-slate-500">{note}</p>
      <a
        href={GOOGLE_MAPS_EXTERNAL_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-medical-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-medical-800"
      >
        <span>Open Location in Google Maps</span>
        <ExternalLink className="h-4 w-4" aria-hidden="true" />
      </a>
    </div>
  );
}

export function HospitalMap({
  hospitalName,
  hospitalAddress,
}: {
  hospitalName: string;
  hospitalAddress: string;
}) {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;

  if (!apiKey) {
    return (
      <MapFallbackCard
        hospitalName={hospitalName}
        hospitalAddress={hospitalAddress}
        note="Google Maps API key not configured in this environment. Use the direct Google Maps link below for directions."
      />
    );
  }

  return (
    <APIProvider
      apiKey={apiKey}
      language="en"
      region="NG"
      libraries={['places', 'marker']}
    >
      <HospitalMapViewport hospitalName={hospitalName} hospitalAddress={hospitalAddress} />
    </APIProvider>
  );
}
