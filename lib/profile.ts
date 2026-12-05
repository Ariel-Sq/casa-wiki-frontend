import { backendFetch } from './backend';
import { identityHeaders } from './server-auth';
import type { BackendProfile, Profile } from './types';

/** Map the backend user row to the flat profile the forms consume. */
export function mapProfile(profile: BackendProfile): Profile {
  return {
    firstName: profile.firstName ?? '',
    lastName: profile.lastName ?? '',
    email: profile.email ?? '',
    phoneNumber: profile.phoneNumber ?? '',
    dni: profile.dni ?? '',
    address: profile.address ?? '',
    addressNumber: profile.addressNumber ?? '',
    floor: profile.floor ?? '',
    apartment: profile.apartment ?? '',
    city: profile.city ?? '',
    state: profile.state ?? '',
    zipCode: profile.zipCode ?? '',
    deliveryNotes: profile.deliveryNotes ?? '',
  };
}

/** Logged-in shopper's saved contact/shipping data. Null when anonymous. */
export async function getProfile(): Promise<Profile | null> {
  try {
    const profile = await backendFetch<BackendProfile>('/api/users/me', {
      headers: await identityHeaders(),
    });
    return mapProfile(profile);
  } catch {
    return null;
  }
}
