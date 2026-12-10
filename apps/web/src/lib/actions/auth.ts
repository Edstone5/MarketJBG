'use server';

import { redirect } from 'next/navigation';
import {
  loginSchema,
  mensajeError,
  primerError,
  recuperarSchema,
  registroSchema,
  restablecerSchema,
} from '@emprende/core';
import { createSupabaseClient } from '@emprende/db';
import { createClient } from '@/lib/supabase/server';
import { rutaInterna } from '@/lib/rutas';

export interface EstadoFormulario {
  error?: string;
  /** Aviso de éxito para formularios que se quedan en la misma página. */
  mensaje?: string;
  /** «Olvidé mi contraseña»: correo al que se envió el código (paso 2). */
  email?: string;
}

export async function iniciarSesion(
  _prev: EstadoFormulario,
  formData: FormData,
): Promise<EstadoFormulario> {
  const resultado = loginSchema.safeParse({
    email: formData.get('email'),
    password: formData.get('password'),
  });
  if (!resultado.success) {
    return { error: primerError(resultado.error) };
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword(resultado.data);
  if (error) {
    return { error: mensajeError(error, 'No se pudo iniciar sesión. Inténtalo de nuevo.') };
  }

  // `next` viene del enlace que nos mandó a iniciar sesión; solo se acepta una ruta interna.
  const destino = formData.get('next');
  redirect(rutaInterna(typeof destino === 'string' ? destino : null));
}

export async function registrarse(
  _prev: EstadoFormulario,
  formData: FormData,
): Promise<EstadoFormulario> {
  const resultado = registroSchema.safeParse({
    email: formData.get('email'),
    password: formData.get('password'),
    nombreCompleto: formData.get('nombreCompleto'),
  });
  if (!resultado.success) {
    return { error: primerError(resultado.error) };
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.signUp({
    email: resultado.data.email,
    password: resultado.data.password,
    options: {
      data: { nombre_completo: resultado.data.nombreCompleto },
      emailRedirectTo: `${process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000'}/auth/callback`,
    },
  });
  if (error) {
    return { error: mensajeError(error, 'No se pudo crear la cuenta. Inténtalo de nuevo.') };
  }

  redirect('/login?registrado=1');
}

/**
 * «Olvidé mi contraseña», paso 1: envía un código al correo. La respuesta es la
 * misma exista o no la cuenta, para no revelar quién está registrado.
 */
export async function pedirCodigo(
  _prev: EstadoFormulario,
  formData: FormData,
): Promise<EstadoFormulario> {
  const resultado = recuperarSchema.safeParse({ email: formData.get('email') });
  if (!resultado.success) {
    return { error: primerError(resultado.error) };
  }

  // Cliente aparte y sin sesión: el código se puede usar desde cualquier equipo.
  const supabase = createSupabaseClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    { auth: { autoRefreshToken: false, persistSession: false } },
  );
  const { error } = await supabase.auth.resetPasswordForEmail(resultado.data.email);
  if (error) {
    return { error: mensajeError(error, 'No se pudo enviar el código. Inténtalo de nuevo.') };
  }

  return { email: resultado.data.email };
}

/** «Olvidé mi contraseña», paso 2: comprueba el código y guarda la contraseña nueva. */
export async function restablecerClave(
  _prev: EstadoFormulario,
  formData: FormData,
): Promise<EstadoFormulario> {
  const resultado = restablecerSchema.safeParse({
    email: formData.get('email'),
    codigo: formData.get('codigo'),
    password: formData.get('password'),
  });
  if (!resultado.success) {
    return { error: primerError(resultado.error) };
  }
  const { email, codigo, password } = resultado.data;

  const supabase = await createClient();
  const { error: errorCodigo } = await supabase.auth.verifyOtp({ email, token: codigo, type: 'recovery' });
  if (errorCodigo) {
    return { error: mensajeError(errorCodigo, 'No se pudo comprobar el código. Inténtalo de nuevo.') };
  }

  const { error: errorClave } = await supabase.auth.updateUser({ password });
  // El código ya se usó: se cierra la sesión que abrió, haya ido bien o no.
  await supabase.auth.signOut();
  if (errorClave) {
    return {
      error: `${mensajeError(errorClave, 'No se pudo cambiar la contraseña.')} Pide un código nuevo.`,
    };
  }

  redirect('/login?restablecida=1');
}

export async function cerrarSesion() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect('/');
}
