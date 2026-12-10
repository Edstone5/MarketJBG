import { useState } from 'react';
import { Alert, Pressable, SafeAreaView, Text, TextInput, View } from 'react-native';
import { router } from 'expo-router';
import { mensajeError, primerError, recuperarSchema, restablecerSchema } from '@emprende/core';
import { supabase } from '@/lib/supabase';
import { Button } from '@/components/Button';

const CAMPO = 'rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-ink';

/** «Olvidé mi contraseña»: primero se pide un código por correo y luego se usa para poner una nueva. */
export default function RecuperarScreen() {
  const [email, setEmail] = useState('');
  const [enviadoA, setEnviadoA] = useState<string | null>(null);
  const [codigo, setCodigo] = useState('');
  const [password, setPassword] = useState('');
  const [enviando, setEnviando] = useState(false);

  async function pedirCodigo() {
    const resultado = recuperarSchema.safeParse({ email: email.trim() });
    if (!resultado.success) {
      Alert.alert('Revisa el formulario', primerError(resultado.error));
      return;
    }

    setEnviando(true);
    const { error } = await supabase.auth.resetPasswordForEmail(resultado.data.email);
    setEnviando(false);

    if (error) {
      Alert.alert('No se pudo enviar el código', mensajeError(error, 'Inténtalo de nuevo en unos minutos.'));
      return;
    }
    setEnviadoA(resultado.data.email);
  }

  async function cambiarClave() {
    const resultado = restablecerSchema.safeParse({ email: enviadoA, codigo, password });
    if (!resultado.success) {
      Alert.alert('Revisa el formulario', primerError(resultado.error));
      return;
    }

    setEnviando(true);
    const { error: errorCodigo } = await supabase.auth.verifyOtp({
      email: resultado.data.email,
      token: resultado.data.codigo,
      type: 'recovery',
    });
    if (errorCodigo) {
      setEnviando(false);
      Alert.alert('No se pudo comprobar el código', mensajeError(errorCodigo, 'Inténtalo de nuevo.'));
      return;
    }

    const { error: errorClave } = await supabase.auth.updateUser({ password: resultado.data.password });
    // El código ya se usó: se cierra la sesión que abrió, haya ido bien o no.
    await supabase.auth.signOut();
    setEnviando(false);

    if (errorClave) {
      Alert.alert(
        'No se pudo cambiar la contraseña',
        `${mensajeError(errorClave, 'Inténtalo de nuevo.')} Pide un código nuevo.`,
      );
      setEnviadoA(null);
      return;
    }
    Alert.alert('Contraseña actualizada', 'Ingresa con la nueva.');
    router.back();
  }

  return (
    <SafeAreaView className="flex-1 justify-center gap-4 bg-white px-6">
      <Text className="text-center text-2xl font-extrabold text-navy">Recupera tu contraseña</Text>

      {!enviadoA ? (
        <>
          <Text className="text-center text-sm text-mute">Te enviaremos un código a tu correo institucional.</Text>
          <View className="gap-1">
            <Text className="text-sm font-medium text-ink">Correo institucional</Text>
            <TextInput
              value={email}
              onChangeText={setEmail}
              autoCapitalize="none"
              autoComplete="email"
              keyboardType="email-address"
              placeholder="tunombre@unjbg.edu.pe"
              className={CAMPO}
            />
          </View>
          <Button texto={enviando ? 'Enviando…' : 'Enviarme un código'} onPress={pedirCodigo} disabled={enviando} />
        </>
      ) : (
        <>
          <Text className="text-center text-sm text-mute">
            Si {enviadoA} tiene una cuenta, le llegará un código en unos minutos. Revisa también el correo no
            deseado.
          </Text>
          <View className="gap-1">
            <Text className="text-sm font-medium text-ink">Código del correo</Text>
            <TextInput
              value={codigo}
              onChangeText={setCodigo}
              keyboardType="number-pad"
              autoComplete="one-time-code"
              className={CAMPO}
            />
          </View>
          <View className="gap-1">
            <Text className="text-sm font-medium text-ink">Contraseña nueva (mínimo 8 caracteres)</Text>
            <TextInput value={password} onChangeText={setPassword} secureTextEntry className={CAMPO} />
          </View>
          <Button texto={enviando ? 'Guardando…' : 'Cambiar contraseña'} onPress={cambiarClave} disabled={enviando} />
          <Pressable onPress={() => setEnviadoA(null)} disabled={enviando}>
            <Text className="text-center text-sm text-primary-700">Pedir otro código</Text>
          </Pressable>
        </>
      )}
    </SafeAreaView>
  );
}
