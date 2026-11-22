import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { BedDouble, Coffee, Compass, Crosshair, ExternalLink, Landmark, Loader2, MapPin, Navigation, Palette, Search, Star, Trees, Utensils, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../contexts/ThemeContext';
import API_BASE from '../lib/api';
import { getCurrentBrowserLocation, requestMapsApi } from '../lib/mapsApi';

const MapCanvas = lazy(() => import('../components/maps/MapCanvas'));

const DEFAULT_MAP_STATE = {
  mode: 'places',
  query: '',
  category: 'all',
  origin: '',
  destination: '',
  travelMode: 'drive',
  result: null,
};
const EMPTY_LOCATIONS = [];
const EMPTY_ROUTE = [];

function readMapState(storageKey) {
  try {
    const saved = JSON.parse(sessionStorage.getItem(storageKey) || 'null');
    return saved && typeof saved === 'object'
      ? { ...DEFAULT_MAP_STATE, ...saved, result: saved.result && typeof saved.result === 'object' ? saved.result : null }
      : DEFAULT_MAP_STATE;
  } catch {
    return DEFAULT_MAP_STATE;
  }
}

const PLACE_CATEGORIES = [
  { value: 'all', label: 'maps.allPlaces', icon: Compass },
  { value: 'catering.restaurant', label: 'maps.restaurants', icon: Utensils },
  { value: 'catering.cafe', label: 'maps.cafes', icon: Coffee },
  { value: 'catering.bakery', label: 'maps.bakeries', icon: Star },
  { value: 'commercial.store', label: 'maps.shops', icon: ExternalLink },
  { value: 'accommodation.hotel', label: 'maps.hotels', icon: BedDouble },
  { value: 'tourism.attraction', label: 'maps.attractions', icon: Landmark },
  { value: 'tourism.museum', label: 'maps.museums', icon: Palette },
  { value: 'leisure.park', label: 'maps.parks', icon: Trees },
  { value: 'commercial.supermarket', label: 'maps.supermarkets', icon: Compass },
  { value: 'healthcare.pharmacy', label: 'maps.pharmacies', icon: Crosshair },
];

const DISCOVERY_OPTIONS = [
  { category: 'catering.restaurant', label: 'maps.discoveryFoodTitle', icon: Utensils, color: 'text-orange-300 bg-orange-400/10' },
  { category: 'catering.cafe', label: 'maps.discoveryCafeTitle', icon: Coffee, color: 'text-amber-300 bg-amber-400/10' },
  { category: 'tourism.attraction', label: 'maps.discoveryAttractionTitle', icon: Landmark, color: 'text-sky-300 bg-sky-400/10' },
  { category: 'leisure.park', label: 'maps.discoveryParkTitle', icon: Trees, color: 'text-emerald-300 bg-emerald-400/10' },
];

function formatDistance(meters) {
  if (!Number.isFinite(Number(meters))) return null;
  return Number(meters) >= 1000 ? `${(Number(meters) / 1000).toFixed(1)} km` : `${Math.round(Number(meters))} m`;
}

function placeKey(place) {
  return String(place.id || `${place.lat},${place.lon}`);
}

export default function MapsPage() {
  const { t, i18n } = useTranslation();
  const { user, loading: authLoading } = useAuth();
  const { theme } = useTheme();
  const darkMode = theme === 'dark';
  const storageKey = `netroot_maps_page:${user?.id || user?.email || 'guest'}`;
  const [persistedMapState, setPersistedMapState] = useState(() => ({ key: storageKey, data: readMapState(storageKey) }));
  const mapState = persistedMapState.key === storageKey ? persistedMapState.data : DEFAULT_MAP_STATE;
  const { mode, query, category, origin, destination, travelMode, result } = mapState;
  const [loading, setLoading] = useState(false);
  const [locating, setLocating] = useState(false);
  const [error, setError] = useState('');
  const [selectedLocationId, setSelectedLocationId] = useState(null);
  const [showLocationPill, setShowLocationPill] = useState(true);
  const listRefs = useRef(new Map());

  const updateMapState = (key, value) => {
    setPersistedMapState((current) => current.key === storageKey
      ? { ...current, data: { ...current.data, [key]: value } }
      : current);
  };
  const setMode = (value) => updateMapState('mode', value);
  const setQuery = (value) => updateMapState('query', value);
  const setCategory = (value) => updateMapState('category', value);
  const setOrigin = (value) => updateMapState('origin', value);
  const setDestination = (value) => updateMapState('destination', value);
  const setTravelMode = (value) => updateMapState('travelMode', value);
  const setResult = (value) => {
    updateMapState('result', value);
    setSelectedLocationId(null);
    setShowLocationPill(true);
  };

  useEffect(() => {
    if (authLoading) return;
    if (persistedMapState.key !== storageKey) {
      setPersistedMapState({ key: storageKey, data: readMapState(storageKey) });
      return;
    }
    try {
      sessionStorage.setItem(storageKey, JSON.stringify(persistedMapState.data));
    } catch {
      // Keep the live result available if browser storage is disabled or full.
    }
  }, [authLoading, storageKey, persistedMapState]);

  const places = (result?.locations || []).filter((location) =>
    location.id !== result?.center?.id && !location.isCurrentLocation
  );
  const selectedPlace = places.find((place) => placeKey(place) === String(selectedLocationId));
  const selectedPhoto = selectedPlace?.photoName
    ? `${API_BASE.replace(/\/+$/, '')}/api/maps/photo?name=${encodeURIComponent(selectedPlace.photoName)}`
    : '';
  const googleMapsTarget = selectedPlace || places[0] || result?.center;
  const googleMapsUrl = googleMapsTarget
    ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(googleMapsTarget.lat != null && googleMapsTarget.lon != null ? `${googleMapsTarget.lat},${googleMapsTarget.lon}` : googleMapsTarget.address || googleMapsTarget.name)}`
    : '';
  const placeDirectionsUrl = selectedPlace
    ? `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(`${selectedPlace.lat},${selectedPlace.lon}`)}`
    : '';

  useEffect(() => {
    if (!selectedLocationId) return;
    listRefs.current.get(String(selectedLocationId))?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, [selectedLocationId]);

  function rankPlaces(locations = []) {
    return [...locations].sort((first, second) =>
      (second.rating || 0) - (first.rating || 0)
      || (second.userRatingCount || 0) - (first.userRatingCount || 0)
      || (first.distanceMeters || 0) - (second.distanceMeters || 0)
    );
  }

  async function searchMaps(event, categoryOverride = category) {
    event?.preventDefault();
    setLoading(true);
    setError('');
    try {
      const identity = { email: user?.email, userId: user?.id };
      let data;
      if (mode === 'route') {
        data = await requestMapsApi('route', {
          ...identity,
          origin: origin.trim(),
          destination: destination.trim(),
          mode: travelMode,
          languageCode: i18n.resolvedLanguage || i18n.language,
        });
        setResult({ ...data, type: 'route', title: `${origin.trim()} → ${destination.trim()}` });
      } else if (mode === 'places') {
        data = await requestMapsApi('places', {
          ...identity,
          location: query.trim(),
          category: categoryOverride,
        });
        setResult({
          ...data,
          type: 'places',
          title: t('maps.resultsNear', { location: query.trim() }),
          locations: [...(data.center ? [data.center] : []), ...rankPlaces(data.locations || [])],
        });
      } else {
        data = await requestMapsApi('geocode', { ...identity, query: query.trim() });
        setResult({
          type: 'search',
          title: t('maps.searchResults'),
          locations: data.locations || [],
        });
      }
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setLoading(false);
    }
  }

  async function searchNearby(selectedCategory = category, title, knownCoordinates, isCurrentLocation = true) {
    setLocating(true);
    setError('');
    try {
      const coordinates = knownCoordinates || await getCurrentBrowserLocation();
      const data = await requestMapsApi('places', {
        email: user?.email,
        userId: user?.id,
        category: selectedCategory,
        coordinates,
      });
      const center = data.center
        ? {
          ...data.center,
          name: isCurrentLocation ? data.center.name : data.center.address || t('maps.selectedMapPoint'),
          isCurrentLocation,
        }
        : data.center;
      setResult({
        ...data,
        center,
        type: 'places',
        title: title || (isCurrentLocation
          ? t('maps.currentLocationResults')
          : t('maps.resultsNear', { location: center?.address || t('maps.selectedMapPoint') })),
        locations: [...(center ? [center] : []), ...rankPlaces(data.locations || [])],
        isCurrentLocation,
      });
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setLocating(false);
    }
  }

  function searchCategory(nextCategory) {
    setCategory(nextCategory);
    const categoryLabel = t(PLACE_CATEGORIES.find((item) => item.value === nextCategory)?.label || 'maps.allPlaces');
    const title = t('maps.discoveryResults', { category: categoryLabel });
    if (query.trim()) {
      searchMaps(undefined, nextCategory);
    } else if (result?.center && Number.isFinite(result.center.lat) && Number.isFinite(result.center.lon)) {
      searchNearby(nextCategory, title, { lat: result.center.lat, lon: result.center.lon }, Boolean(result.isCurrentLocation));
    } else {
      searchNearby(nextCategory, title);
    }
  }

  function handleMapSelect(locationId) {
    const place = places.find((candidate) => placeKey(candidate) === String(locationId));
    if (place) setSelectedLocationId(String(locationId));
  }

  function handleMapClick(coordinates) {
    if (mode === 'places' && !loading && !locating) {
      searchNearby(category, undefined, coordinates, false);
    }
  }

  const isDark = darkMode;
  const glassSurface = isDark
    ? 'border-white/10 bg-slate-950/75 text-white shadow-2xl shadow-black/30 backdrop-blur-xl'
    : 'border-white/70 bg-white/80 text-gray-900 shadow-xl backdrop-blur-xl';
  const mutedText = isDark ? 'text-slate-400' : 'text-slate-500';
  const inputSurface = isDark
    ? 'border-white/10 bg-white/[0.06] text-white placeholder:text-slate-500 focus-within:border-blue-400/60'
    : 'border-gray-200 bg-white/80 text-gray-900 placeholder:text-gray-400 focus-within:border-blue-400';
  const modeIndex = ['places', 'search', 'route'].indexOf(mode);

  return (
    <main className={`relative h-[100dvh] min-h-[520px] w-full overflow-hidden ${isDark ? 'bg-slate-950' : 'bg-slate-100'}`}>
      <Suspense fallback={<div className={`absolute inset-0 animate-pulse ${isDark ? 'bg-slate-950' : 'bg-slate-200'}`} />}>
        <MapCanvas
          locations={result?.locations || EMPTY_LOCATIONS}
          routeCoordinates={result?.routeCoordinates || EMPTY_ROUTE}
          darkMode={isDark}
          selectedLocationId={selectedLocationId}
          onSelectLocation={handleMapSelect}
          onMapClick={handleMapClick}
          immersive
          openInGoogleMapsUrl={googleMapsUrl}
        />
      </Suspense>

      {result?.isCurrentLocation && result.center?.address && showLocationPill && (
        <div className={`absolute left-1/2 top-16 z-20 flex max-w-[min(640px,calc(100%-32px))] -translate-x-1/2 items-start gap-2 rounded-2xl px-3 py-2 text-xs sm:top-4 ${glassSurface}`}>
          <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cyan-400" />
          <span className="min-w-0 flex-1 whitespace-normal break-words leading-relaxed">{result.center.address}</span>
          <button type="button" onClick={() => setShowLocationPill(false)} aria-label={t('maps.dismissCurrentLocation')} className="ml-1 shrink-0 rounded-full p-1 hover:bg-white/10">
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      <section className={`absolute bottom-3 left-3 top-3 z-20 flex w-[min(390px,calc(100%-24px))] flex-col overflow-hidden rounded-3xl border ${glassSurface}`}>
        <header className="shrink-0 px-4 pb-3 pt-4 sm:px-5">
          <div className="mb-4 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-blue-500/15 text-blue-400">
              <Compass className="h-5 w-5" />
            </div>
            <div className="min-w-0 flex-1">
              <h1 className="text-base font-bold tracking-tight">{t('maps.title')}</h1>
              <p className={`mt-0.5 truncate text-[11px] ${mutedText}`}>{t('maps.spatialSubtitle')}</p>
            </div>
            <span className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-2 py-1 text-[9px] font-semibold uppercase tracking-wider text-emerald-300">
              {t('maps.liveMap')}
            </span>
          </div>

          <div className={`relative grid grid-cols-3 rounded-2xl border p-1 ${isDark ? 'border-white/10 bg-black/25' : 'border-gray-200 bg-gray-100/70'}`}>
            <span
              aria-hidden="true"
              className="absolute bottom-1 left-1 top-1 w-[calc((100%-0.5rem)/3)] rounded-xl bg-blue-600 shadow-md shadow-blue-950/30 transition-transform duration-300 ease-out"
              style={{ transform: `translateX(${Math.max(modeIndex, 0) * 100}%)` }}
            />
            {['places', 'search', 'route'].map((value) => (
              <button
                key={value}
                type="button"
                onClick={() => { setMode(value); setError(''); }}
                aria-pressed={mode === value}
                className={`relative z-10 rounded-xl px-2 py-2 text-xs font-semibold transition-colors ${mode === value ? 'text-white' : mutedText}`}
              >
                {t(`maps.${value}`)}
              </button>
            ))}
          </div>
        </header>

        <div className="min-h-0 flex-1 overflow-y-auto px-4 pb-4 sm:px-5">
          {mode === 'route' ? (
            <form onSubmit={searchMaps} className="space-y-3">
              <label className={`flex items-center gap-2 rounded-xl border px-3 py-2 ${inputSurface}`}>
                <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-400" />
                <input required value={origin} onChange={(event) => setOrigin(event.target.value)} placeholder={t('maps.originPlaceholder')} aria-label={t('maps.origin')} className="min-w-0 flex-1 bg-transparent text-sm outline-none" />
              </label>
              <label className={`flex items-center gap-2 rounded-xl border px-3 py-2 ${inputSurface}`}>
                <span className="h-2 w-2 shrink-0 rounded-full bg-rose-400" />
                <input required value={destination} onChange={(event) => setDestination(event.target.value)} placeholder={t('maps.destinationPlaceholder')} aria-label={t('maps.destination')} className="min-w-0 flex-1 bg-transparent text-sm outline-none" />
              </label>
              <div className="flex gap-2">
                <select value={travelMode} onChange={(event) => setTravelMode(event.target.value)} aria-label={t('maps.travelMode')} className={`min-w-0 flex-1 rounded-xl border px-3 py-2.5 text-sm outline-none ${inputSurface}`} style={{ colorScheme: isDark ? 'dark' : 'light' }}>
                  {['drive', 'walk', 'bicycle'].map((value) => (
                    <option key={value} value={value} style={{ backgroundColor: isDark ? '#0f172a' : '#ffffff', color: isDark ? '#f8fafc' : '#111827' }}>
                      {t(`maps.${value}`)}
                    </option>
                  ))}
                </select>
                <button type="submit" disabled={loading || locating} className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-500 disabled:opacity-60">
                  {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Navigation className="h-4 w-4" />}
                  {t('maps.getRoute')}
                </button>
              </div>
            </form>
          ) : (
            <form onSubmit={searchMaps}>
              <label className={`flex items-center gap-2 rounded-2xl border p-1.5 pl-3 transition-colors ${inputSurface}`}>
                <Search className={`h-4 w-4 shrink-0 ${mutedText}`} />
                <input
                  required
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder={t(mode === 'places' ? 'maps.queryPlaceholder' : 'maps.addressToFind')}
                  aria-label={t(mode === 'places' ? 'maps.cityOrAddress' : 'maps.addressToFind')}
                  className="min-w-0 flex-1 bg-transparent py-1.5 text-sm outline-none"
                />
                {mode === 'places' && (
                  <button
                    type="button"
                    onClick={() => searchNearby(category)}
                    disabled={locating || loading}
                    aria-label={t('maps.useMyLocation')}
                    title={t('maps.useMyLocation')}
                    className="inline-flex h-9 shrink-0 items-center justify-center gap-1.5 rounded-xl bg-blue-600 px-2.5 text-white transition-colors hover:bg-blue-500 disabled:opacity-60"
                  >
                    {locating ? <Loader2 className="h-4 w-4 animate-spin" /> : <Crosshair className="h-4 w-4" />}
                    <span className="whitespace-nowrap text-[10px] font-semibold">{t('maps.useMyLocation')}</span>
                  </button>
                )}
                {mode === 'search' && (
                  <button
                    type="submit"
                    disabled={loading}
                    aria-label={t('maps.search')}
                    title={t('maps.search')}
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-white transition-colors hover:bg-blue-500 disabled:opacity-60"
                  >
                    {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Search className="h-4 w-4" />}
                  </button>
                )}
              </label>
            </form>
          )}

          {mode === 'places' && (
            <div className="-mx-1 mt-3 flex gap-2 overflow-x-auto px-1 pb-1 scrollbar-thin" aria-label={t('maps.placeType')}>
              {PLACE_CATEGORIES.map((item) => {
                const Icon = item.icon;
                const active = category === item.value;
                return (
                  <button
                    key={item.value}
                    type="button"
                    onClick={() => searchCategory(item.value)}
                    disabled={loading || locating}
                    aria-pressed={active}
                    className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-2 text-[11px] font-semibold transition-colors disabled:opacity-50 ${
                      active
                        ? 'border-blue-400/40 bg-blue-500/20 text-blue-200'
                        : isDark
                          ? 'border-white/10 bg-white/[0.04] text-slate-400 hover:border-white/20 hover:text-white'
                          : 'border-gray-200 bg-white/70 text-gray-600 hover:bg-white hover:text-gray-900'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    {t(item.label)}
                  </button>
                );
              })}
            </div>
          )}

          {mode === 'places' && (
            <p className={`mt-2 text-[10px] ${mutedText}`}>{t('maps.tapMapToExplore')}</p>
          )}

          {error && (
            <div role="alert" className={`mt-3 rounded-xl border px-3 py-2.5 text-xs ${isDark ? 'border-red-400/20 bg-red-500/10 text-red-300' : 'border-red-200 bg-red-50 text-red-700'}`}>
              {error}
            </div>
          )}

          <div className={`my-4 h-px ${isDark ? 'bg-white/10' : 'bg-gray-200'}`} />

          {loading || locating ? (
            <div className={`flex items-center gap-2 py-4 text-xs ${mutedText}`}>
              <Loader2 className="h-4 w-4 animate-spin text-blue-400" />
              {t(locating ? 'maps.locating' : 'maps.searching')}
            </div>
          ) : result?.type === 'places' ? (
            <section aria-label={t('maps.nearbyRecommendations')}>
              <div className="mb-3 flex items-center justify-between gap-2">
                <div>
                  <h2 className="text-sm font-bold">{t('maps.nearbyRecommendations')}</h2>
                  <p className={`mt-0.5 text-[11px] ${mutedText}`}>{places.length} {t('maps.placesFound')}</p>
                </div>
                {result.isCurrentLocation && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-cyan-400/10 px-2 py-1 text-[10px] font-medium text-cyan-300">
                    <MapPin className="h-3 w-3" />{t('maps.nearYou')}
                  </span>
                )}
              </div>
              {places.length ? (
                <ol className="space-y-2">
                  {places.map((place, index) => {
                    const id = placeKey(place);
                    const active = String(selectedLocationId) === id;
                    const photoUrl = place.photoName
                      ? `${API_BASE.replace(/\/+$/, '')}/api/maps/photo?name=${encodeURIComponent(place.photoName)}`
                      : '';
                    return (
                      <li
                        key={id}
                        ref={(element) => {
                          if (element) listRefs.current.set(id, element);
                          else listRefs.current.delete(id);
                        }}
                        className={`overflow-hidden rounded-2xl border transition-all ${
                          active
                            ? 'border-blue-400/80 bg-blue-500/15 shadow-lg shadow-blue-500/20 ring-1 ring-blue-400/30'
                            : isDark
                              ? 'border-white/[0.07] bg-white/[0.035]'
                              : 'border-gray-200 bg-white/65'
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => setSelectedLocationId(id)}
                          aria-pressed={active}
                          className="flex w-full items-center gap-3 p-2.5 text-left"
                        >
                          {photoUrl ? (
                            <img src={photoUrl} alt="" className="h-14 w-14 shrink-0 rounded-xl object-cover" loading="lazy" />
                          ) : (
                            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-blue-500/10 text-blue-300">
                              <MapPin className="h-5 w-5" />
                            </span>
                          )}
                          <span className="min-w-0 flex-1">
                            <span className="flex items-center gap-1.5">
                              <span className="truncate text-xs font-semibold">{place.name}</span>
                              {place.rating != null && (
                                <span className="inline-flex shrink-0 items-center gap-0.5 text-[10px] font-bold text-amber-300">
                                  <Star className="h-3 w-3 fill-current" />{Number(place.rating).toFixed(1)}
                                </span>
                              )}
                            </span>
                            <span className={`mt-1 block truncate text-[10px] ${mutedText}`}>{place.address || t('maps.addressUnavailable')}</span>
                            <span className={`mt-1 block text-[10px] ${mutedText}`}>{formatDistance(place.distanceMeters) || `${t('maps.placeNumber')} ${index + 1}`}</span>
                          </span>
                          <Navigation className={`h-4 w-4 shrink-0 ${active ? 'text-blue-300' : mutedText}`} />
                        </button>
                      </li>
                    );
                  })}
                </ol>
              ) : (
                <p className={`rounded-xl border border-dashed p-4 text-center text-xs ${mutedText} ${isDark ? 'border-white/10' : 'border-gray-300'}`}>
                  {t('maps.noNearbyPlaces')}
                </p>
              )}
            </section>
          ) : result?.type === 'search' ? (
            <section>
              <h2 className="mb-3 text-sm font-bold">{result.title}</h2>
              <ol className="space-y-2">
                {(result.locations || []).map((location) => (
                  <li key={placeKey(location)} className={`rounded-xl border ${isDark ? 'border-white/10 bg-white/[0.04]' : 'border-gray-200 bg-white/70'}`}>
                    <button type="button" onClick={() => setSelectedLocationId(placeKey(location))} className="flex w-full items-start gap-2.5 p-3 text-left">
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" />
                      <span className="min-w-0">
                        <span className="block truncate text-xs font-semibold">{location.name}</span>
                        <span className={`mt-1 block text-[10px] ${mutedText}`}>{location.address}</span>
                      </span>
                    </button>
                  </li>
                ))}
              </ol>
            </section>
          ) : result?.type === 'route' ? (
            <section>
              <h2 className="text-sm font-bold">{result.title}</h2>
              <p className={`mt-2 text-xs ${mutedText}`}>
                {[formatDistance(result.distanceMeters), result.durationSeconds ? `${Math.round(result.durationSeconds / 60)} min` : null].filter(Boolean).join(' · ')}
              </p>
              {result.steps?.length > 0 && (
                <ol className={`mt-3 space-y-2 border-l border-blue-400/30 pl-3 text-xs ${mutedText}`}>
                  {result.steps.slice(0, 8).map((step, index) => <li key={`${step}-${index}`}>{step}</li>)}
                </ol>
              )}
            </section>
          ) : (
            <section>
              <div className="mb-3 flex items-center gap-2">
                <Compass className="h-4 w-4 text-blue-400" />
                <h2 className="text-sm font-bold">{t('maps.nearbyDiscoveryTitle')}</h2>
              </div>
              <p className={`mb-3 text-xs leading-relaxed ${mutedText}`}>{t('maps.nearbyDiscoveryDescription')}</p>
              <div className="space-y-2">
                {DISCOVERY_OPTIONS.map((option) => {
                  const Icon = option.icon;
                  return (
                    <button
                      key={option.category}
                      type="button"
                      onClick={() => searchCategory(option.category)}
                      disabled={loading || locating}
                      className={`flex w-full items-center gap-3 rounded-2xl border p-3 text-left transition-colors ${
                        isDark ? 'border-white/[0.07] bg-white/[0.035] hover:border-white/15 hover:bg-white/[0.07]' : 'border-gray-200 bg-white/65 hover:bg-white'
                      }`}
                    >
                      <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${option.color}`}><Icon className="h-4 w-4" /></span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-xs font-semibold">{t(option.label)}</span>
                        <span className={`mt-0.5 block truncate text-[10px] ${mutedText}`}>{t('maps.discoveryCardHint')}</span>
                      </span>
                      <Navigation className={`h-3.5 w-3.5 ${mutedText}`} />
                    </button>
                  );
                })}
              </div>
              <p className={`mt-3 text-center text-[10px] ${mutedText}`}>{t('maps.nearbyDiscoveryPrivacy')}</p>
            </section>
          )}
        </div>
      </section>

      {selectedPlace && (
        <div className={`absolute bottom-3 right-3 top-3 z-30 flex w-[min(390px,calc(100%-24px))] flex-col overflow-hidden rounded-3xl border ${glassSurface}`} role="dialog" aria-modal="false" aria-label={selectedPlace.name}>
          <div className="relative min-h-44 shrink-0 bg-gradient-to-br from-slate-800 via-blue-950 to-slate-900">
            {selectedPhoto && (
              <img src={selectedPhoto} alt={selectedPlace.name} onError={(event) => { event.currentTarget.style.display = 'none'; }} className="absolute inset-0 h-full w-full object-cover" />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/15 to-transparent" />
            <button type="button" onClick={() => setSelectedLocationId(null)} aria-label={t('maps.closePlaceDetails')} className="absolute right-3 top-3 rounded-full border border-white/15 bg-slate-950/70 p-2 text-white backdrop-blur hover:bg-slate-900">
              <X className="h-4 w-4" />
            </button>
            {selectedPlace.photoAttributions?.length > 0 && (
              <div className="absolute bottom-2 right-3 text-[9px] text-white/80">
                {selectedPlace.photoAttributions.map((credit, index) => (
                  <span key={`${credit.displayName}-${index}`}>
                    {index > 0 ? ', ' : 'Photo '}
                    {credit.uri ? <a href={credit.uri} target="_blank" rel="noreferrer" className="underline">{credit.displayName}</a> : credit.displayName}
                  </span>
                ))}
              </div>
            )}
          </div>
          <div className="min-h-0 flex-1 overflow-y-auto p-4">
            <h2 className="text-lg font-bold">{selectedPlace.name}</h2>
            <div className={`mt-2 flex flex-wrap items-center gap-2 text-xs ${mutedText}`}>
              {selectedPlace.rating != null && (
                <span className="inline-flex items-center gap-1 rounded-full bg-amber-400/10 px-2 py-1 font-semibold text-amber-300">
                  <Star className="h-3 w-3 fill-current" />{Number(selectedPlace.rating).toFixed(1)}
                  {selectedPlace.userRatingCount != null && ` (${Number(selectedPlace.userRatingCount).toLocaleString()})`}
                </span>
              )}
              {formatDistance(selectedPlace.distanceMeters) && <span className="rounded-full bg-white/10 px-2 py-1">{formatDistance(selectedPlace.distanceMeters)} {t('maps.away')}</span>}
              {selectedPlace.openNow != null && <span className={`rounded-full px-2 py-1 ${selectedPlace.openNow ? 'bg-emerald-400/10 text-emerald-300' : 'bg-rose-400/10 text-rose-300'}`}>{selectedPlace.openNow ? t('maps.openNow') : t('maps.closedNow')}</span>}
            </div>
            <div className="mt-4 flex gap-2">
              <a href={placeDirectionsUrl} target="_blank" rel="noreferrer" className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-blue-600 px-3 py-2.5 text-xs font-semibold text-white hover:bg-blue-500">
                <Navigation className="h-3.5 w-3.5" />{t('maps.getDirections')}
              </a>
              <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${selectedPlace.lat},${selectedPlace.lon}`)}`} target="_blank" rel="noreferrer" aria-label={t('maps.openInGoogleMaps')} title={t('maps.openInGoogleMaps')} className={`inline-flex items-center justify-center rounded-xl border px-3 ${isDark ? 'border-white/10 bg-white/[0.05] hover:bg-white/10' : 'border-gray-200 bg-white/70 hover:bg-white'}`}>
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
            <div className={`mt-4 space-y-3 border-t pt-4 text-xs ${isDark ? 'border-white/10' : 'border-gray-200'}`}>
              {selectedPlace.address && <p className={mutedText}>{selectedPlace.address}</p>}
              {selectedPlace.phone && <a href={`tel:${selectedPlace.phone.replace(/[^+\d]/g, '')}`} className="block text-blue-300">{selectedPlace.phone}</a>}
              {selectedPlace.website && <a href={selectedPlace.website} target="_blank" rel="noreferrer" className="block truncate text-blue-300 hover:underline">{selectedPlace.website}</a>}
              {selectedPlace.description && <p className={`leading-relaxed ${mutedText}`}>{selectedPlace.description}</p>}
              {selectedPlace.openingHours?.length > 0 && (
                <details>
                  <summary className={`cursor-pointer ${mutedText}`}>{t('maps.openingHours')}</summary>
                  <div className={`mt-2 space-y-1 ${mutedText}`}>{selectedPlace.openingHours.map((hours) => <p key={hours}>{hours}</p>)}</div>
                </details>
              )}
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
