'use server';

import { revalidatePath } from 'next/cache';
import { BACKEND_URL } from '@/lib/env';
import { identityHeaders } from '@/lib/server-auth';
import type { Profile } from '@/lib/types';

export interface ProfileResult {
  error?: string;
}

/**
 * Save the shopper's contact/shipping data. Email is not editable here
 * (it comes from Google sign-in), so it is not sent to the backend.
 */
export async function saveProfileAction(input: Profile): Promise<ProfileResult> {
  const payload = {
    firstName: input.firstName.trim(),
    lastName: input.lastName.trim(),
    phoneNumber: input.phoneNumber.trim(),
    dni: input.dni.trim(),
    address: input.address.trim(),
    addressNumber: input.addressNumber.trim(),
    floor: input.floor.trim(),
    apartment: input.apartment.trim(),
    city: input.city.trim(),
    state: input.state.trim(),
    zipCode: input.zipCode.trim(),
    deliveryNotes: input.deliveryNotes.trim(),
  };

  try {
    const res = await fetch(`${BACKEND_URL}/api/users/me`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        ...(await identityHeaders()),
      },
      body: JSON.stringify(payload),
      cache: 'no-store',
    });

    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      const message = Array.isArray(data?.message)
        ? data.message.join(' ')
        : data?.message;
      return {
        error:
          typeof message === 'string'
            ? message
            : 'No pudimos guardar tus datos. Intentá de nuevo.',
      };
    }

    revalidatePath('/cuenta');
    return {};
  } catch (error) {
    console.error('[profile] save failed', error);
    return {
      error: 'No pudimos conectar con Casa Wiki. Revisá tu conexión e intentá de nuevo.',
    };
  }
}
