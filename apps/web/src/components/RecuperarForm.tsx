'use client';

import { useState } from 'react';
import { KeyRound, Lock, Mail } from 'lucide-react';
import { pedirCodigo, restablecerClave, type EstadoFormulario } from '@/lib/actions/auth';
import { useAccion } from '@/lib/useAccion';
import { CampoConIcono } from './CampoConIcono';

const estadoInicial: EstadoFormulario = {};
const BOTON =
  'w-full rounded-xl bg-brand px-4 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-navy disabled:opacity-60';

/** Dos pasos en la misma página: pedir el código y usarlo. El correo nunca viaja en la dirección. */
export function RecuperarForm() {
  const [pedido, propsPedido, pidiendo] = useAccion(pedirCodigo, estadoInicial);
  const [cambio, propsCambio, cambiando] = useAccion(restablecerClave, estadoInicial);
  // El envío que se descartó al pulsar «Pedir otro código».
  const [descartado, setDescartado] = useState<EstadoFormulario | null>(null);
  const email = pedido !== descartado ? pedido.email : undefined;

  if (!email) {
    return (
      <form key="pedir" {...propsPedido} className="flex flex-col gap-4">
        <CampoConIcono
          id="email"
          name="email"
          type="email"
          etiqueta="Correo institucional"
          icono={Mail}
          required
          autoComplete="email"
          placeholder="tunombre@unjbg.edu.pe"
        />

        {pedido.error && (
          <p role="alert" className="text-sm text-red-700">
            {pedido.error}
          </p>
        )}

        <button type="submit" disabled={pidiendo} className={BOTON}>
          {pidiendo ? 'Enviando…' : 'Enviarme un código'}
        </button>
      </form>
    );
  }

  return (
    <form key="cambiar" {...propsCambio} className="flex flex-col gap-4">
      <p role="status" className="rounded-xl border border-green-200 bg-green-50 p-3 text-sm text-green-800">
        Si <strong>{email}</strong> tiene una cuenta, le llegará un código en unos minutos. Revisa también el
        correo no deseado.
      </p>
      <input type="hidden" name="email" value={email} />

      <CampoConIcono
        id="codigo"
        name="codigo"
        type="text"
        etiqueta="Código del correo"
        icono={KeyRound}
        required
        inputMode="numeric"
        autoComplete="one-time-code"
      />

      <CampoConIcono
        id="password"
        name="password"
        type="password"
        etiqueta="Contraseña nueva (mínimo 8 caracteres)"
        icono={Lock}
        required
        minLength={8}
        autoComplete="new-password"
      />

      {cambio.error && (
        <p role="alert" className="text-sm text-red-700">
          {cambio.error}
        </p>
      )}

      <button type="submit" disabled={cambiando} className={BOTON}>
        {cambiando ? 'Guardando…' : 'Cambiar contraseña'}
      </button>

      <button type="button" onClick={() => setDescartado(pedido)} className="text-sm font-bold text-brand">
        Pedir otro código
      </button>
    </form>
  );
}
