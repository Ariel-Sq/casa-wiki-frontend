'use client';

import { useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { Check, Loader2 } from 'lucide-react';
import { saveProfileAction } from '@/app/actions/profile';
import { PROVINCIAS } from '@/lib/provincias';
import type { Profile } from '@/lib/types';

/**
 * Self-service contact/shipping data. The same fields the checkout captures,
 * so what is saved here is exactly what autocompletes on the next purchase.
 */
export function ProfileForm({ profile }: { profile: Profile }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [form, setForm] = useState<Profile>(profile);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const update = (field: keyof Profile) => (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => setForm((prev) => ({ ...prev, [field]: event.target.value }));

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setMessage(null);
    setError(null);

    startTransition(async () => {
      const result = await saveProfileAction(form);
      if (result.error) {
        setError(result.error);
        return;
      }
      setMessage('Datos guardados. Los vamos a usar en tu próxima compra.');
      router.refresh();
    });
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-line bg-surface p-6"
    >
      <div className="flex items-end justify-between gap-3">
        <div>
          <p className="eyebrow text-olive-dark">Tu cuenta</p>
          <h2 className="mt-1 font-display text-[26px] leading-tight">
            Datos de contacto y entrega
          </h2>
        </div>
      </div>
      <p className="mt-1 text-[11.5px] text-muted">
        Se completan solos en el checkout. Mantenelos al día para que la entrega
        no tenga errores.
      </p>

      <div className="mt-5 grid gap-4 sm:grid-cols-6">
        <label className="block sm:col-span-3">
          <span className="text-[10.5px] font-semibold uppercase tracking-[0.12em] text-muted">
            Nombre
          </span>
          <input value={form.firstName} onChange={update('firstName')} className="field mt-1.5" />
        </label>
        <label className="block sm:col-span-3">
          <span className="text-[10.5px] font-semibold uppercase tracking-[0.12em] text-muted">
            Apellido
          </span>
          <input value={form.lastName} onChange={update('lastName')} className="field mt-1.5" />
        </label>
        <label className="block sm:col-span-3">
          <span className="text-[10.5px] font-semibold uppercase tracking-[0.12em] text-muted">
            DNI / CUIT
          </span>
          <input
            inputMode="numeric"
            value={form.dni}
            onChange={update('dni')}
            className="field mt-1.5"
          />
        </label>
        <label className="block sm:col-span-3">
          <span className="text-[10.5px] font-semibold uppercase tracking-[0.12em] text-muted">
            WhatsApp
          </span>
          <input
            type="tel"
            value={form.phoneNumber}
            onChange={update('phoneNumber')}
            className="field mt-1.5"
          />
        </label>
        <label className="block sm:col-span-4">
          <span className="text-[10.5px] font-semibold uppercase tracking-[0.12em] text-muted">
            Calle
          </span>
          <input
            value={form.address}
            onChange={update('address')}
            className="field mt-1.5"
          />
        </label>
        <label className="block sm:col-span-2">
          <span className="text-[10.5px] font-semibold uppercase tracking-[0.12em] text-muted">
            Número
          </span>
          <input
            value={form.addressNumber}
            onChange={update('addressNumber')}
            className="field mt-1.5"
          />
        </label>
        <label className="block sm:col-span-2">
          <span className="text-[10.5px] font-semibold uppercase tracking-[0.12em] text-muted">
            Piso
          </span>
          <input value={form.floor} onChange={update('floor')} className="field mt-1.5" />
        </label>
        <label className="block sm:col-span-2">
          <span className="text-[10.5px] font-semibold uppercase tracking-[0.12em] text-muted">
            Depto
          </span>
          <input
            value={form.apartment}
            onChange={update('apartment')}
            className="field mt-1.5"
          />
        </label>
        <label className="block sm:col-span-2">
          <span className="text-[10.5px] font-semibold uppercase tracking-[0.12em] text-muted">
            Código postal
          </span>
          <input
            value={form.zipCode}
            onChange={update('zipCode')}
            className="field mt-1.5"
          />
        </label>
        <label className="block sm:col-span-3">
          <span className="text-[10.5px] font-semibold uppercase tracking-[0.12em] text-muted">
            Localidad
          </span>
          <input value={form.city} onChange={update('city')} className="field mt-1.5" />
        </label>
        <label className="block sm:col-span-3">
          <span className="text-[10.5px] font-semibold uppercase tracking-[0.12em] text-muted">
            Provincia
          </span>
          <select value={form.state} onChange={update('state')} className="field mt-1.5">
            <option value="">Elegí una provincia</option>
            {PROVINCIAS.map((provincia) => (
              <option key={provincia} value={provincia}>
                {provincia}
              </option>
            ))}
          </select>
        </label>
        <label className="block sm:col-span-6">
          <span className="text-[10.5px] font-semibold uppercase tracking-[0.12em] text-muted">
            Aclaraciones de entrega
          </span>
          <textarea
            rows={3}
            value={form.deliveryNotes}
            onChange={update('deliveryNotes')}
            placeholder="Entre calles, timbre, portón, indicaciones de acceso, horarios…"
            className="field mt-1.5 resize-none"
          />
        </label>
      </div>

      {error && (
        <p className="mt-4 rounded-lg bg-[#fdecea] px-4 py-3 text-[12.5px] text-[#93000a]">
          {error}
        </p>
      )}
      {message && (
        <p className="mt-4 flex items-center gap-2 rounded-lg bg-olive-pale px-4 py-3 text-[12.5px] text-olive-dark">
          <Check className="size-4" /> {message}
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="btn btn-primary mt-4 py-3 text-[11px] uppercase tracking-[0.08em] disabled:opacity-60"
      >
        {pending ? (
          <>
            <Loader2 className="size-4 animate-spin" /> Guardando...
          </>
        ) : (
          'Guardar datos'
        )}
      </button>
    </form>
  );
}
