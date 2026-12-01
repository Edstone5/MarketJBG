import { useEffect, useState } from 'react';
import { Linking, Pressable, SafeAreaView, ScrollView, Text, View } from 'react-native';
import { Image } from 'expo-image';
import { useLocalSearchParams } from 'expo-router';
import { BadgeCheck, MessageCircle } from 'lucide-react-native';
import { obtenerProductoPorId, registrarVisita } from '@emprende/db';
import { supabase } from '@/lib/supabase';
import { obtenerVisitante } from '@/lib/visitante';

const formatoPEN = new Intl.NumberFormat('es-PE', { style: 'currency', currency: 'PEN' });

export default function ProductoScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [producto, setProducto] = useState<Awaited<ReturnType<typeof obtenerProductoPorId>> | null>(
    null,
  );
  const [noDisponible, setNoDisponible] = useState(false);

  useEffect(() => {
    if (!id) return;
    obtenerProductoPorId(supabase, id)
      .then(setProducto)
      .catch((error) => {
        console.warn('Error al cargar el producto', error);
        setNoDisponible(true);
      });
  }, [id]);

  // RF09: cuenta la visita a esta publicación (la base de datos decide si suma; una falla aquí se ignora).
  const emprendimientoId = (producto?.emprendimiento as unknown as { id: string } | null)?.id;
  const productoId = producto?.id;
  useEffect(() => {
    if (!emprendimientoId || !productoId) return;
    registrarVisita(supabase, {
      emprendimientoId,
      productoId,
      tipo: 'producto',
      visitante: obtenerVisitante(),
    }).catch(() => {});
  }, [emprendimientoId, productoId]);

  if (!producto) {
    return (
      <SafeAreaView className="flex-1 items-center justify-center bg-white">
        <Text className="px-8 text-center text-mute">
          {noDisponible ? 'Este producto ya no está disponible.' : 'Cargando…'}
        </Text>
      </SafeAreaView>
    );
  }

  const emprendimiento = producto.emprendimiento as unknown as {
    id: string;
    nombre: string;
    whatsapp: string;
  } | null;

  function contactar() {
    if (!emprendimiento) return;
    registrarVisita(supabase, {
      emprendimientoId: emprendimiento.id,
      productoId: producto?.id,
      tipo: 'contacto',
      visitante: obtenerVisitante(),
    }).catch(() => {});
    const numero = emprendimiento.whatsapp.replace(/\D/g, '');
    const mensaje = encodeURIComponent(
      `Hola, vi "${producto?.nombre}" en MarketJBG y me interesa 🙂`,
    );
    Linking.openURL(`https://wa.me/${numero}?text=${mensaje}`);
  }

  return (
    <SafeAreaView className="flex-1 bg-page">
      <ScrollView>
        <View className="aspect-square w-full bg-tint">
          {producto.imagenes[0] && (
            <Image
              source={{ uri: producto.imagenes[0] }}
              style={{ width: '100%', height: '100%' }}
              contentFit="cover"
            />
          )}
        </View>

        <View className="gap-3 p-4">
          <Text className="text-2xl font-extrabold text-navy">{producto.nombre}</Text>
          <Text className="text-4xl font-extrabold text-brand">
            {formatoPEN.format(producto.precio)}
          </Text>
          <Text className="leading-6 text-ink">{producto.descripcion}</Text>

          {emprendimiento && (
            <View className="mt-2 flex-row items-center gap-2 rounded-2xl border border-slate-100 bg-white p-4 shadow-sm">
              <BadgeCheck size={18} color="#1769d2" />
              <Text className="text-sm font-medium text-ink">
                {emprendimiento.nombre} · Emprendimiento verificado
              </Text>
            </View>
          )}

          {emprendimiento && (
            <Pressable
              onPress={contactar}
              className="mt-2 flex-row items-center justify-center gap-2 rounded-2xl bg-whatsapp px-5 py-4 active:bg-green-800"
            >
              <MessageCircle size={18} color="#fff" />
              <Text className="text-base font-bold text-white">Contactar por WhatsApp</Text>
            </Pressable>
          )}
          <Text className="text-xs text-mute">
            MarketJBG no procesa pagos. Coordina la entrega y el pago directamente con el vendedor.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
