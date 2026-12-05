import { supabase } from './supabase';

export interface LocationSettings {
  address: string;
  maps_url: string;
}

export const DEFAULT_LOCATION: LocationSettings = {
  address: 'Caseros 181, Villa Cura Brochero',
  maps_url: 'https://maps.app.goo.gl/wcVpfwFbV5ToMKSh6',
};

const LOCATION_KEY = 'location';

export async function fetchLocationSettings(): Promise<LocationSettings> {
  const { data, error } = await supabase
    .from('site_settings')
    .select('value')
    .eq('key', LOCATION_KEY)
    .maybeSingle();

  if (error || !data?.value) {
    return DEFAULT_LOCATION;
  }

  const value = data.value as Partial<LocationSettings>;
  return {
    address: value.address?.trim() || DEFAULT_LOCATION.address,
    maps_url: value.maps_url?.trim() || DEFAULT_LOCATION.maps_url,
  };
}

export async function saveLocationSettings(settings: LocationSettings): Promise<string | null> {
  const { error } = await supabase
    .from('site_settings')
    .upsert(
      {
        key: LOCATION_KEY,
        value: {
          address: settings.address.trim(),
          maps_url: settings.maps_url.trim(),
        },
      },
      { onConflict: 'key' }
    );

  return error ? error.message : null;
}
