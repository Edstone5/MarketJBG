import { useEffect, useState } from 'react';
import { Alert, SafeAreaView, ScrollView, Text, TextInput, View } from 'react-native';
import { router } from 'expo-router';
import {
  estadoEfectivo,
  ETIQUETAS_ESTADO_PAGO,
  formatearFecha,
  mensajeError,
  PRECIO_SUSCRIPCION_MENSUAL,
  primerError,
  reportarPagoSchema,
  type EstadoEmprendimiento,
} from '@emprende/core';
import { obtenerMiEmprendimiento, reportarPago, type Database } from '@emprende/db';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/providers/AuthProvider';
import { Button } from '@/components/Button';
import { ImageUploader } from '@/components/ImageUploader';

type Pago = Database['public']['Tables']['pagos']['Row'];

export default function SuscripcionScreen() {
  const { user } = useAuth();
  const [emprendimientoId, setEmprendimientoId] = useState<string | null>(null);
  const [estado, setEstado] = useState<EstadoEmprendimiento>('pendiente');
  const [activoHasta, setActivoHasta] = useState<string | null>(null);
  const [pagos, setPagos] = useState<Pago[]>([]);
  const [monto, setMonto] = useState(String(PRECIO_SUSCRIPCION_MENSUAL));
  const [comprobante, setComprobante] = useState<string[]>([]);
  const [enviando, setEnviando] = useState(false);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    if (!user) return;
    obtenerMiEmprendimiento(supabase, user.id)
      .then((emprendimiento) => {
        if (!emprendimiento) return;
        setEmprendimientoId(emprendimiento.id);
        setEstado(estadoEfectivo(emprendimiento.estado, emprendimiento.activo_hasta));
        setActivoHasta(emprendimiento.activo_hasta);
        const lista = (emprendimiento.pagos ?? []) as Pago[];
        setPagos([...lista].sort((a, b) => b.creado_en.localeCompare(a.creado_en)));
      })
      .catch((error) =>
        Alert.alert('No se pudo cargar tu suscripción', mensajeError(error, 'Inténtalo de nuevo.')),
      )
      .finally(() => setCargando(false));
  }, [user]);

  async function reportar() {
    const resultado = reportarPagoSchema.safeParse({
      montoReportado: Number(monto),
      comprobanteUrl: comprobante[0],
    });
    if (!resultado.success) {
      Alert.alert('Revisa el formulario', primerError(resultado.error));
      return;
    }
    if (!emprendimientoId) return;

    setEnviando(true);
    try {
      await reportarPago(supabase, emprendimientoId, resultado.data);
      Alert.alert(
        'Pago reportado',
        'Un administrador validará tu comprobante, normalmente en menos de 24 horas.',
      );
      router.back();
    } catch (error) {
      Alert.alert('No se pudo reportar el pago', mensajeError(error, 'Inténtalo de nuevo.'));
    } finally {
      setEnviando(false);
    }
  }

  if (cargando) return null;

  return (
    <SafeAreaView className="flex-1 bg-page">
      <ScrollView contentContainerStyle={{ padding: 16, gap: 16 }}>
        <Text className="text-2xl font-extrabold text-navy">Suscripción mensual</Text>
        <Text className="text-sm text-mute">
          Tu emprendimiento aparece en el catálogo público mientras la suscripción esté vigente.
          Paga S/ {PRECIO_SUSCRIPCION_MENSUAL} por Yape y sube el comprobante para que un
          administrador lo valide.
        </Text>

        <View className="rounded-2xl border border-slate-100 bg-white p-4 shadow-sm">
          <Text className="mb-1 text-sm font-semibold text-ink">Estado</Text>
          <Text className="text-sm text-ink">
            {estado === 'activo' && `Vigente hasta el ${formatearFecha(activoHasta)}.`}
            {estado === 'pendiente' && 'Aún no tienes una suscripción validada.'}
            {estado === 'vencido' && 'Tu suscripción venció. Reporta un nuevo pago para volver al catálogo.'}
            {estado === 'suspendido' && 'Tu emprendimiento está suspendido. Escríbenos para revisar tu caso.'}
          </Text>
        </View>

        {pagos.length > 0 && (
          <View className="rounded-2xl border border-slate-100 bg-white p-4 shadow-sm">
            <Text className="mb-2 text-sm font-semibold text-ink">
              Historial de pagos
            </Text>
            {pagos.map((pago) => (
              <View key={pago.id} className="flex-row items-center justify-between py-1">
                <Text className="text-sm text-ink">S/ {pago.monto_reportado}</Text>
                <Text className="text-sm text-mute">{formatearFecha(pago.creado_en)}</Text>
                <Text className="text-sm font-medium text-ink">
                  {ETIQUETAS_ESTADO_PAGO[pago.estado] ?? pago.estado}
                </Text>
              </View>
            ))}
          </View>
        )}

        <View className="gap-1">
          <Text className="text-sm font-medium text-ink">Monto pagado (S/)</Text>
          <TextInput
            value={monto}
            onChangeText={setMonto}
            keyboardType="decimal-pad"
            className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-ink"
          />
        </View>

        <View className="gap-1">
          <Text className="text-sm font-medium text-ink">
            Captura del comprobante Yape
          </Text>
          <ImageUploader
            bucket="comprobantes"
            value={comprobante}
            onChange={setComprobante}
            maxFiles={1}
          />
        </View>

        <Button
          texto={enviando ? 'Enviando…' : 'Reportar pago'}
          onPress={reportar}
          disabled={enviando || !emprendimientoId || estado === 'suspendido'}
        />
      </ScrollView>
    </SafeAreaView>
  );
}
