'use client';

import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { MapPin, Loader2, Check, ExternalLink } from 'lucide-react';
import {
  DEFAULT_LOCATION,
  fetchLocationSettings,
  saveLocationSettings,
} from '@/lib/settings';

export default function AdminLocation() {
  const [address, setAddress] = useState(DEFAULT_LOCATION.address);
  const [mapsUrl, setMapsUrl] = useState(DEFAULT_LOCATION.maps_url);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    let active = true;
    fetchLocationSettings().then((loc) => {
      if (!active) return;
      setAddress(loc.address);
      setMapsUrl(loc.maps_url);
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!address.trim() || !mapsUrl.trim()) {
      setErrorMsg('Completá la dirección y el enlace de Google Maps.');
      return;
    }

    setSaving(true);
    setErrorMsg('');
    setSaved(false);

    const err = await saveLocationSettings({ address, maps_url: mapsUrl });
    setSaving(false);

    if (err) {
      setErrorMsg('No se pudo guardar la ubicación. Verificá la tabla site_settings en Supabase.');
      return;
    }

    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 size={24} className="animate-spin text-black/20" />
      </div>
    );
  }

  return (
    <motion.div
      key="location"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.3 }}
    >
      <div className="glass-card p-6 md:p-12 max-w-xl mx-auto">
        <div className="flex items-center gap-3 mb-2">
          <MapPin size={18} className="text-black/40" />
          <h3 className="text-base md:text-lg font-semibold font-[family-name:var(--font-syne)]">
            Ubicación de la Barbería
          </h3>
        </div>
        <p className="text-xs md:text-sm text-black/35 mb-8">
          Esta dirección se muestra al confirmar un turno y en el comprobante final.
        </p>

        <form onSubmit={handleSave} className="flex flex-col gap-5">
          <div>
            <label className="text-[11px] text-black/35 uppercase tracking-wider block mb-1.5">
              Dirección *
            </label>
            <input
              type="text"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="w-full bg-black/[0.02] border border-black/8 px-4 py-3 text-sm text-black outline-none focus:border-black/20 transition-colors font-[family-name:var(--font-space)]"
              placeholder="Ej: Caseros 181, Villa Cura Brochero"
            />
          </div>

          <div>
            <label className="text-[11px] text-black/35 uppercase tracking-wider block mb-1.5">
              Enlace de Google Maps *
            </label>
            <input
              type="url"
              value={mapsUrl}
              onChange={(e) => setMapsUrl(e.target.value)}
              className="w-full bg-black/[0.02] border border-black/8 px-4 py-3 text-sm text-black outline-none focus:border-black/20 transition-colors font-[family-name:var(--font-space)]"
              placeholder="https://maps.app.goo.gl/..."
            />
            {mapsUrl.trim() && (
              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[11px] text-black/40 hover:text-black mt-2 transition-colors"
              >
                <ExternalLink size={11} />
                Probar enlace en Google Maps
              </a>
            )}
          </div>

          {errorMsg && (
            <div className="bg-red-50 border border-red-100 p-3 text-center">
              <p className="text-xs text-red-500 font-[family-name:var(--font-space)]">{errorMsg}</p>
            </div>
          )}

          {saved && (
            <div className="bg-black/[0.03] border border-black/10 p-3 flex items-center justify-center gap-2">
              <Check size={14} className="text-black" />
              <p className="text-xs text-black font-[family-name:var(--font-space)]">
                Ubicación actualizada correctamente
              </p>
            </div>
          )}

          <button
            type="submit"
            disabled={saving}
            className="btn-primary w-full mt-2 disabled:opacity-40"
          >
            {saving ? <Loader2 size={16} className="animate-spin" /> : 'Guardar Ubicación'}
          </button>
        </form>
      </div>
    </motion.div>
  );
}
