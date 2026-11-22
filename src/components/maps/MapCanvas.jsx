import { useEffect, useRef, useState } from 'react';
import { ExternalLink, Map as MapIcon, Maximize, Minus, Pause, Play, Plus, RotateCcw } from 'lucide-react';
import { useTranslation } from 'react-i18next';

let googleMapsPromise;
const EMPTY_ARRAY = [];
const CLUSTER_CELL_SIZE = 64;

function loadGoogleMaps() {
  if (window.google?.maps) return Promise.resolve(window.google.maps);
  if (googleMapsPromise) return googleMapsPromise;
  const key = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;
  if (!key) return Promise.reject(new Error('Set VITE_GOOGLE_MAPS_API_KEY to display Google Maps.'));
  googleMapsPromise = new Promise((resolve, reject) => {
    const existing = document.querySelector('script[data-google-maps]');
    if (existing) {
      existing.addEventListener('load', () => resolve(window.google.maps), { once: true });
      existing.addEventListener('error', () => reject(new Error('Google Maps could not be loaded.')), { once: true });
      return;
    }
    const script = document.createElement('script');
    script.dataset.googleMaps = 'true';
    script.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(key)}&v=weekly`;
    script.async = true;
    script.onload = () => resolve(window.google.maps);
    script.onerror = () => reject(new Error('Google Maps could not be loaded. Check the browser key and API settings.'));
    document.head.appendChild(script);
  });
  return googleMapsPromise;
}

function placeMarkerIcon(maps, location, index, active = false) {
  const isCurrentLocation = location.isCurrentLocation;
  const rating = Number(location.rating);
  if (isCurrentLocation) {
    const svg = '<svg xmlns="http://www.w3.org/2000/svg" width="56" height="64" viewBox="0 0 56 64"><circle cx="28" cy="31" r="25" fill="#ef4444" fill-opacity=".2"/><path d="M28 5 51 57 28 45 5 57Z" fill="#ef4444" stroke="white" stroke-width="4" stroke-linejoin="round"/></svg>';
    return {
      url: `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`,
      scaledSize: new maps.Size(56, 64),
      anchor: new maps.Point(28, 32),
    };
  }
  if (Number.isFinite(rating)) {
    const fillColor = active ? '#f59e0b' : '#1d4ed8';
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="40" viewBox="0 0 64 40"><path d="M32 40 24 31h16z" fill="${fillColor}"/><rect x="1" y="1" width="62" height="31" rx="15.5" fill="${fillColor}" stroke="white" stroke-width="2"/><text x="32" y="21" fill="white" font-family="Arial,sans-serif" font-size="12" font-weight="700" text-anchor="middle">★ ${rating.toFixed(1)}</text></svg>`;
    return {
      url: `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`,
      scaledSize: new maps.Size(active ? 72 : 64, active ? 45 : 40),
      anchor: new maps.Point(active ? 36 : 32, active ? 45 : 40),
    };
  }
  return {
    path: maps.SymbolPath.CIRCLE,
    scale: active ? 14 : 11,
    fillColor: active ? '#f59e0b' : '#2563eb',
    fillOpacity: 1,
    strokeColor: '#ffffff',
    strokeWeight: active ? 3 : 2,
  };
}

function pointAlongRoute(route, progress) {
  const segmentDistances = [];
  let totalDistance = 0;
  for (let index = 1; index < route.length; index += 1) {
    const distance = haversineDistance(route[index - 1], route[index]);
    segmentDistances.push(distance);
    totalDistance += distance;
  }
  if (!totalDistance) return { lat: route[0][0], lng: route[0][1] };
  let remainingDistance = totalDistance * Math.max(0, Math.min(1, progress));
  for (let index = 0; index < segmentDistances.length; index += 1) {
    const segmentDistance = segmentDistances[index];
    if (remainingDistance <= segmentDistance || index === segmentDistances.length - 1) {
      const fraction = segmentDistance ? remainingDistance / segmentDistance : 0;
      const start = route[index];
      const end = route[index + 1];
      return { lat: start[0] + (end[0] - start[0]) * fraction, lng: start[1] + (end[1] - start[1]) * fraction };
    }
    remainingDistance -= segmentDistance;
  }
  const last = route[route.length - 1];
  return { lat: last[0], lng: last[1] };
}

function haversineDistance([firstLat, firstLng], [secondLat, secondLng]) {
  const radians = (degrees) => degrees * Math.PI / 180;
  const latitudeDelta = radians(secondLat - firstLat);
  const longitudeDelta = radians(secondLng - firstLng);
  const value = Math.sin(latitudeDelta / 2) ** 2
    + Math.cos(radians(firstLat)) * Math.cos(radians(secondLat)) * Math.sin(longitudeDelta / 2) ** 2;
  return 6371000 * 2 * Math.atan2(Math.sqrt(value), Math.sqrt(1 - value));
}

export default function MapCanvas({
  locations = EMPTY_ARRAY,
  routeCoordinates = EMPTY_ARRAY,
  height = 320,
  darkMode = false,
  selectedLocationId,
  onSelectLocation,
  onMapClick,
  immersive = false,
  openInGoogleMapsUrl,
}) {
  const { t } = useTranslation();
  const containerRef = useRef(null);
  const mapNode = useRef(null);
  const mapRef = useRef(null);
  const markerRefs = useRef(new Map());
  const clusterRefs = useRef([]);
  const routeMarkerRef = useRef(null);
  const teardownRef = useRef(() => {});
  const progressRef = useRef(0);
  const selectCallbackRef = useRef(onSelectLocation);
  const mapClickCallbackRef = useRef(onMapClick);
  const translateRef = useRef(t);
  const [error, setError] = useState('');
  const [routeProgress, setRouteProgress] = useState(0);
  const [playingRoute, setPlayingRoute] = useState(false);
  const validLocations = locations.filter((location) => Number.isFinite(location.lat) && Number.isFinite(location.lon));
  const validRoute = routeCoordinates.filter((point) => Array.isArray(point) && point.length === 2);

  useEffect(() => {
    selectCallbackRef.current = onSelectLocation;
    mapClickCallbackRef.current = onMapClick;
  }, [onSelectLocation, onMapClick]);

  useEffect(() => {
    translateRef.current = t;
  }, [t]);

  useEffect(() => {
    let cancelled = false;
    loadGoogleMaps().then((maps) => {
      if (cancelled || !mapNode.current) return;
      setError('');
      const points = [...validLocations.map(({ lat, lon }) => ({ lat, lng: lon })), ...validRoute.map(([lat, lng]) => ({ lat, lng }))];
      const map = new maps.Map(mapNode.current, {
        center: points[0] || { lat: 20, lng: 0 },
        zoom: points.length ? 11 : 2,
        mapTypeControl: false,
        streetViewControl: !immersive,
        fullscreenControl: !immersive,
        zoomControl: !immersive,
        gestureHandling: immersive ? 'greedy' : 'cooperative',
        colorScheme: darkMode ? 'DARK' : 'LIGHT',
      });
      mapRef.current = map;
      const mapClickListener = map.addListener('click', (event) => {
        if (!event.latLng) return;
        mapClickCallbackRef.current?.({ lat: event.latLng.lat(), lon: event.latLng.lng() });
      });

      const bounds = new maps.LatLngBounds();
      points.forEach((point) => bounds.extend(point));
      if (points.length === 1) map.setCenter(points[0]);
      else if (points.length > 1) map.fitBounds(bounds, 48);

      const markerById = new Map();
      validLocations.forEach((location, index) => {
        const locationId = String(location.id || `${location.lat},${location.lon}`);
        const marker = new maps.Marker({
          position: { lat: location.lat, lng: location.lon },
          title: location.name,
          label: !location.isCurrentLocation && !Number.isFinite(Number(location.rating))
            ? { text: String(index + 1), color: '#ffffff', fontSize: '11px', fontWeight: '700' }
            : undefined,
          icon: placeMarkerIcon(maps, location, index),
          zIndex: location.isCurrentLocation ? 5000 : index + 1,
          map: null,
        });
        marker.addListener('click', () => {
          selectCallbackRef.current?.(locationId);
        });
        markerById.set(locationId, { marker, location, index });
      });
      markerRefs.current = markerById;

      const clearClusters = () => {
        clusterRefs.current.forEach((marker) => marker.setMap(null));
        clusterRefs.current = [];
      };
      const rebuildVisibleMarkers = () => {
        const projection = map.getProjection();
        if (!projection) return;
        clearClusters();
        markerById.forEach(({ marker }) => marker.setMap(null));
        const zoomScale = 2 ** (map.getZoom() || 0);
        const groups = new Map();
        markerById.forEach((entry, locationId) => {
          if (entry.location.isCurrentLocation) {
            entry.marker.setMap(map);
            return;
          }
          const point = projection.fromLatLngToPoint(entry.marker.getPosition());
          const cellKey = `${Math.floor((point.x * zoomScale) / CLUSTER_CELL_SIZE)}:${Math.floor((point.y * zoomScale) / CLUSTER_CELL_SIZE)}`;
          if (!groups.has(cellKey)) groups.set(cellKey, []);
          groups.get(cellKey).push({ ...entry, locationId });
        });
        groups.forEach((group) => {
          if (group.length === 1) {
            group[0].marker.setMap(map);
            return;
          }
          const center = group.reduce((sum, item) => ({
            lat: sum.lat + item.location.lat / group.length,
            lng: sum.lng + item.location.lon / group.length,
          }), { lat: 0, lng: 0 });
          const cluster = new maps.Marker({
            map,
            position: center,
            label: { text: String(group.length), color: '#ffffff', fontSize: '12px', fontWeight: '700' },
            icon: { path: maps.SymbolPath.CIRCLE, scale: 17, fillColor: '#0f172a', fillOpacity: 0.96, strokeColor: '#60a5fa', strokeWeight: 3 },
            zIndex: 2000,
            title: `${group.length} ${translateRef.current('maps.nearbyPlacesCount')}`,
          });
          cluster.addListener('click', () => {
            map.panTo(center);
            map.setZoom(Math.min((map.getZoom() || 11) + 2, 20));
          });
          clusterRefs.current.push(cluster);
        });
      };
      const zoomListener = map.addListener('zoom_changed', rebuildVisibleMarkers);
      const idleListener = map.addListener('idle', rebuildVisibleMarkers);

      let routePolyline;
      if (validRoute.length > 1) {
        const path = validRoute.map(([lat, lng]) => ({ lat, lng }));
        routePolyline = new maps.Polyline({ path, geodesic: true, strokeColor: '#2563eb', strokeOpacity: 0.9, strokeWeight: 5, map });
        routeMarkerRef.current = new maps.Marker({
          map,
          position: pointAlongRoute(validRoute, progressRef.current),
          title: translateRef.current('maps.routeReplayMarker'),
          zIndex: 3000,
          icon: { path: maps.SymbolPath.CIRCLE, scale: 7, fillColor: '#f97316', fillOpacity: 1, strokeColor: '#fff', strokeWeight: 2 },
        });
      } else {
        routeMarkerRef.current = null;
      }

      teardownRef.current = () => {
        maps.event.removeListener(mapClickListener);
        maps.event.removeListener(zoomListener);
        maps.event.removeListener(idleListener);
        markerById.forEach(({ marker }) => {
          maps.event.clearInstanceListeners(marker);
          marker.setMap(null);
        });
        clearClusters();
        routePolyline?.setMap(null);
        routeMarkerRef.current?.setMap(null);
        routeMarkerRef.current = null;
      };
    }).catch((loadError) => { if (!cancelled) setError(loadError.message); });
    return () => {
      cancelled = true;
      teardownRef.current();
      teardownRef.current = () => {};
      markerRefs.current.clear();
      mapRef.current = null;
    };
  }, [locations, routeCoordinates, darkMode, immersive]);

  useEffect(() => {
    setRouteProgress(0);
    progressRef.current = 0;
    setPlayingRoute(false);
  }, [routeCoordinates]);

  useEffect(() => {
    progressRef.current = routeProgress;
    if (!routeMarkerRef.current || validRoute.length < 2) return;
    routeMarkerRef.current.setPosition(pointAlongRoute(validRoute, routeProgress));
  }, [routeProgress, routeCoordinates]);

  useEffect(() => {
    if (!playingRoute) return undefined;
    const timer = window.setInterval(() => {
      const nextProgress = Math.min(1, progressRef.current + 1 / 300);
      progressRef.current = nextProgress;
      setRouteProgress(nextProgress);
      if (nextProgress >= 1) setPlayingRoute(false);
    }, 40);
    return () => window.clearInterval(timer);
  }, [playingRoute]);

  useEffect(() => {
    const locationId = selectedLocationId;
    if (!mapRef.current || !window.google?.maps) return undefined;
    const entry = locationId ? markerRefs.current.get(String(locationId)) : null;
    const marker = entry?.marker;
    markerRefs.current.forEach(({ marker: itemMarker, location: itemLocation, index: itemIndex }) => {
      const active = Boolean(marker && itemMarker === marker);
      itemMarker.setIcon(placeMarkerIcon(window.google.maps, itemLocation, itemIndex, active));
      itemMarker.setZIndex(itemLocation.isCurrentLocation ? 5000 : active ? 4000 : itemIndex + 1);
      if (!active) itemMarker.setAnimation(null);
    });
    if (!entry) return undefined;
    const { location } = entry;
    if (marker.getMap()) {
      marker.setAnimation(window.google.maps.Animation.BOUNCE);
      mapRef.current.panTo(marker.getPosition());
      mapRef.current.setZoom(Math.max(mapRef.current.getZoom() || 0, 15));
      const timer = window.setTimeout(() => {
        marker.setAnimation(null);
      }, 700);
      return () => window.clearTimeout(timer);
    }
    mapRef.current.panTo({ lat: location.lat, lng: location.lon });
    mapRef.current.setZoom(Math.max(mapRef.current.getZoom() || 0, 15));
    return undefined;
  }, [selectedLocationId]);

  function toggleRoutePlayback() {
    if (routeProgress >= 1) {
      progressRef.current = 0;
      setRouteProgress(0);
    }
    setPlayingRoute((isPlaying) => !isPlaying);
  }

  function resetRoutePlayback() {
    setPlayingRoute(false);
    progressRef.current = 0;
    setRouteProgress(0);
  }

  function changeZoom(amount) {
    const map = mapRef.current;
    if (map) map.setZoom(Math.max(2, Math.min(21, (map.getZoom() || 2) + amount)));
  }

  function toggleStreetView() {
    const map = mapRef.current;
    if (!map) return;
    const panorama = map.getStreetView();
    panorama.setPosition(map.getCenter());
    panorama.setPov({ heading: 0, pitch: 0 });
    panorama.setVisible(!panorama.getVisible());
  }

  function enterFullscreen() {
    const container = containerRef.current;
    if (!container?.requestFullscreen) {
      setError(t('maps.fullscreenUnavailable'));
      return;
    }
    container.requestFullscreen().catch(() => setError(t('maps.fullscreenUnavailable')));
  }

  const surfaceClass = immersive
    ? 'absolute inset-0'
    : `relative overflow-hidden rounded-xl border ${darkMode ? 'border-[#2a2a2a]' : 'border-gray-200'}`;
  const glassClass = darkMode
    ? 'border border-white/10 bg-slate-950/75 text-white shadow-2xl shadow-black/30 backdrop-blur-xl'
    : 'border border-white/70 bg-white/80 text-gray-900 shadow-xl backdrop-blur-xl';

  return (
    <div ref={containerRef} className={surfaceClass}>
      <div ref={mapNode} style={{ height: immersive ? '100%' : height, width: '100%' }} aria-label="Google Map" />
      {immersive && openInGoogleMapsUrl && (
        <a
          href={openInGoogleMapsUrl}
          target="_blank"
          rel="noreferrer"
          className={`absolute right-4 top-4 z-10 inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-xs font-semibold ${glassClass}`}
        >
          <ExternalLink className="h-3.5 w-3.5" />
          {t('maps.openInGoogleMaps')}
        </a>
      )}
      {immersive && (
        <div className={`absolute bottom-5 right-4 z-10 flex flex-col overflow-hidden rounded-full ${glassClass}`}>
          <button type="button" onClick={() => changeZoom(1)} aria-label={t('maps.zoomIn')} className="flex h-10 w-10 items-center justify-center hover:bg-white/10">
            <Plus className="h-4 w-4" />
          </button>
          <span className="mx-auto h-px w-5 bg-current opacity-15" />
          <button type="button" onClick={() => changeZoom(-1)} aria-label={t('maps.zoomOut')} className="flex h-10 w-10 items-center justify-center hover:bg-white/10">
            <Minus className="h-4 w-4" />
          </button>
          <span className="mx-auto h-px w-5 bg-current opacity-15" />
          <button type="button" onClick={toggleStreetView} aria-label={t('maps.streetView')} title={t('maps.streetView')} className="flex h-10 w-10 items-center justify-center hover:bg-white/10">
            <MapIcon className="h-4 w-4" />
          </button>
          <span className="mx-auto h-px w-5 bg-current opacity-15" />
          <button type="button" onClick={enterFullscreen} aria-label={t('maps.fullscreen')} title={t('maps.fullscreen')} className="flex h-10 w-10 items-center justify-center hover:bg-white/10">
            <Maximize className="h-4 w-4" />
          </button>
        </div>
      )}
      {validRoute.length > 1 && (
        <div className={`absolute bottom-3 z-10 flex items-center gap-2 rounded-xl border px-3 py-2 shadow-lg backdrop-blur ${immersive ? 'inset-x-3 sm:left-[410px] sm:right-20' : 'inset-x-3'} ${glassClass}`}>
          <span className="hidden shrink-0 text-[11px] font-semibold sm:inline">{t('maps.routeReplay')}</span>
          <button type="button" onClick={toggleRoutePlayback} aria-label={t(playingRoute ? 'maps.pauseRoute' : 'maps.playRoute')} title={t(playingRoute ? 'maps.pauseRoute' : 'maps.playRoute')} className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-600 text-white hover:bg-blue-700">
            {playingRoute ? <Pause className="h-4 w-4" /> : <Play className="ml-0.5 h-4 w-4" />}
          </button>
          <button type="button" onClick={resetRoutePlayback} aria-label={t('maps.resetRoute')} title={t('maps.resetRoute')} className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full hover:bg-white/10">
            <RotateCcw className="h-4 w-4" />
          </button>
          <input type="range" min="0" max="1" step="0.001" value={routeProgress} aria-label={t('maps.routeProgress')} onChange={(event) => { setPlayingRoute(false); setRouteProgress(Number(event.target.value)); }} className="min-w-0 flex-1 accent-blue-600" />
          <span className="w-9 shrink-0 text-right text-[10px] tabular-nums text-gray-400">{Math.round(routeProgress * 100)}%</span>
        </div>
      )}
      {error && <div role="alert" className={`absolute inset-x-3 bottom-3 z-20 rounded-lg px-3 py-2 text-xs ${darkMode ? 'bg-slate-950/90 text-red-300' : 'bg-white/95 text-red-700'} shadow`}>{error}</div>}
    </div>
  );
}
