/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef, useState } from 'react';
import {
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useApiIsLoaded,
  useApiLoadingStatus,
  APILoadingStatus,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import { ExternalLink, MapPin } from 'lucide-react';
import { useLanguage } from '../i18n';

const OFFICE_QUERY = '48/1/1 Dambulla Road, Kurunegala, Sri Lanka';
const DIRECTIONS_URL =
  'https://www.google.com/maps/search/?api=1&query=' +
  encodeURIComponent('AL Tawi Travels, 48/1/1 Dambulla Road, Kurunegala, Sri Lanka');

interface LatLngLiteral {
  lat: number;
  lng: number;
}

interface PlaceCandidate {
  location?: {
    lat: (() => number) | number;
    lng: (() => number) | number;
  } | null;
  formattedAddress?: string | null;
}

interface ResolvedPlace {
  location: LatLngLiteral;
  displayName: string;
  formattedAddress: string;
}

export default function OfficeMap() {
  const { t } = useLanguage();
  const isLoaded = useApiIsLoaded();
  const loadingStatus = useApiLoadingStatus();
  const placesLib = useMapsLibrary('places');

  const [markerRef, marker] = useAdvancedMarkerRef();
  const [infoOpen, setInfoOpen] = useState(true);
  const [resolvedPlace, setResolvedPlace] = useState<ResolvedPlace | null>(null);
  const [lookupError, setLookupError] = useState<string | null>(null);
  const [isSearching, setIsSearching] = useState(false);

  const lastFetchedKeyRef = useRef<string | null>(null);
  const inFlightRef = useRef(false);

  useEffect(() => {
    if (!placesLib || !isLoaded) return;
    if (lastFetchedKeyRef.current === OFFICE_QUERY || inFlightRef.current) return;

    let cancelled = false;
    inFlightRef.current = true;
    setIsSearching(true);
    setLookupError(null);

    const request = {
      textQuery: OFFICE_QUERY,
      fields: ['displayName', 'location', 'formattedAddress'],
      language: 'en',
      region: 'lk',
      maxResultCount: 1,
    };

    placesLib.Place.searchByText(request)
      .then((res: { places?: PlaceCandidate[] }) => {
        if (cancelled) return;
        lastFetchedKeyRef.current = OFFICE_QUERY;
        const first = res.places?.[0];
        if (first?.location) {
          const lat = typeof first.location.lat === 'function' ? first.location.lat() : Number(first.location.lat);
          const lng = typeof first.location.lng === 'function' ? first.location.lng() : Number(first.location.lng);
          setResolvedPlace({
            location: { lat, lng },
            displayName: 'AL Tawi Travels',
            formattedAddress: first.formattedAddress || '48/1/1, First Floor, Dambulla Road, Kurunagala',
          });
        } else {
          setLookupError('Address could not be resolved automatically.');
        }
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        lastFetchedKeyRef.current = OFFICE_QUERY;
        const msg = err instanceof Error ? err.message : String(err);
        if (msg.includes('RESOURCE_EXHAUSTED') || msg.includes('429') || msg.includes('OVER_QUERY_LIMIT')) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        setLookupError('Unable to load Places location data right now.');
      })
      .finally(() => {
        inFlightRef.current = false;
        if (!cancelled) {
          setIsSearching(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [placesLib, isLoaded]);

  const mapFailed =
    loadingStatus === APILoadingStatus.FAILED || loadingStatus === APILoadingStatus.AUTH_FAILURE;

  return (
    <div className="mt-16 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-2xl bg-[#167D65]/10 flex items-center justify-center text-[#167D65] shrink-0">
            <MapPin className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-2xl font-bold font-serif text-[#10243A]">{t.officeMap.title}</h3>
            <p className="text-slate-600 text-sm mt-1">{t.officeMap.subtitle}</p>
          </div>
        </div>

        <a
          href={DIRECTIONS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full md:w-auto inline-flex items-center justify-center gap-2 bg-[#10243A] hover:bg-[#167D65] text-white px-5 py-3 rounded-xl text-xs font-semibold transition-colors shrink-0 min-h-[44px]"
        >
          <span>{t.officeMap.directionsCta}</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>

      {/* Explicit sized container required for Google Maps (CF2) */}
      <div className="w-full h-[280px] sm:h-[380px] rounded-2xl overflow-hidden border border-slate-200 bg-[#F7F8FA] relative">
        {mapFailed || lookupError ? (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-[#10243A]/10 text-[#10243A] flex items-center justify-center">
              <MapPin className="w-6 h-6" />
            </div>
            <p className="text-sm font-semibold text-[#10243A]">
              48/1/1, First Floor, Dambulla Road, Kurunagala
            </p>
            <p className="text-xs text-slate-500 max-w-md">{t.officeMap.fallbackNote}</p>
            <a
              href={DIRECTIONS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#167D65] hover:bg-[#136652] text-white px-4 py-2.5 rounded-xl text-xs font-semibold transition-colors"
            >
              <span>{t.officeMap.directionsCta}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        ) : !resolvedPlace ? (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center space-y-2">
            <div className="w-8 h-8 rounded-full border-2 border-[#167D65] border-t-transparent animate-spin" />
            <p className="text-xs font-medium text-slate-600">
              {isSearching ? t.officeMap.loading : t.officeMap.loading}
            </p>
          </div>
        ) : (
          <GoogleMap
            defaultCenter={resolvedPlace.location}
            defaultZoom={16}
            mapId="DEMO_MAP_ID"
            gestureHandling="cooperative"
            internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
            style={{ width: '100%', height: '100%' }}
          >
            <AdvancedMarker
              ref={markerRef}
              position={resolvedPlace.location}
              title="AL Tawi Travels — Kurunagala Office"
              onClick={() => setInfoOpen((prev) => !prev)}
            >
              <Pin background="#10243A" borderColor="#D6AE62" glyphColor="#D6AE62" scale={1.25} />
            </AdvancedMarker>

            {infoOpen && marker && (
              <InfoWindow anchor={marker} onCloseClick={() => setInfoOpen(false)} maxWidth={260}>
                <div className="p-1 space-y-1 text-[#10243A]">
                  <p className="font-bold text-sm">{resolvedPlace.displayName}</p>
                  <p className="text-xs text-slate-600">
                    48/1/1, First Floor, Dambulla Road, Kurunagala
                  </p>
                  <p className="text-[11px] font-semibold text-[#167D65]">
                    Govt. Approved · Lic. No: L L NO 2465
                  </p>
                  <a
                    href={DIRECTIONS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#167D65] hover:underline pt-1"
                  >
                    <span>{t.officeMap.directionsCta}</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </InfoWindow>
            )}
          </GoogleMap>
        )}
      </div>
    </div>
  );
}
