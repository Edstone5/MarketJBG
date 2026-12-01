import { useCallback, useEffect, useState } from 'react';
import { FlatList, Pressable, RefreshControl, SafeAreaView, Text, View } from 'react-native';
import { router } from 'expo-router';
import { ArrowRight, MessageCircle, ShieldCheck, Zap } from 'lucide-react-native';
import { colors } from '@emprende/ui';
import { listarProductosCatalogo } from '@emprende/db';
import { supabase, supabaseConfigurado } from '@/lib/supabase';
import { Degradado } from '@/components/Degradado';
import { LogoMarca } from '@/components/LogoMarca';
import { ProductCard, type ProductoCatalogo } from '@/components/ProductCard';

export default function InicioScreen() {
  const [productos, setProductos] = useState<ProductoCatalogo[]>([]);
  const [cargando, setCargando] = useState(true);
  const [fallo, setFallo] = useState(false);

  const cargar = useCallback(async () => {
    if (!supabaseConfigurado) {
      setCargando(false);
      return;
    }
    try {
      setFallo(false);
      const data = await listarProductosCatalogo(supabase, { ordenarPor: 'recientes' });
      setProductos((data ?? []) as unknown as ProductoCatalogo[]);
    } catch (error) {
      console.warn('Error al cargar el catálogo', error);
      setFallo(true);
    } finally {
      setCargando(false);
    }
  }, []);

  useEffect(() => {
    // Carga de datos al montar: el estado se actualiza dentro de `cargar`,
    // no de forma síncrona en el cuerpo del efecto.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    cargar();
  }, [cargar]);

  return (
    <SafeAreaView className="flex-1 bg-page">
      <FlatList
        data={productos}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={{ gap: 12, paddingHorizontal: 16 }}
        contentContainerStyle={{ gap: 12, paddingBottom: 24 }}
        refreshControl={<RefreshControl refreshing={cargando} onRefresh={cargar} />}
        renderItem={({ item }) => <ProductCard producto={item} />}
        ListHeaderComponent={
          <View className="gap-5 pb-1">
            <View className="flex-row items-center justify-between bg-white px-4 py-3">
              <LogoMarca />
              <View className="rounded-full bg-tint px-3 py-1">
                <Text className="text-xs font-semibold text-brand">UNJBG · Tacna</Text>
              </View>
            </View>

            <View className="px-4">
              <Degradado colores={[colors.navy, colors.brand, colors.brand2]} className="rounded-3xl p-6">
                <View className="mb-3 flex-row items-center gap-1.5 self-start rounded-full bg-white/15 px-3 py-1">
                  <Zap size={14} color="#ffffff" />
                  <Text className="text-xs font-semibold text-white">Hecho por estudiantes de la UNJBG</Text>
                </View>
                <Text className="text-3xl font-extrabold leading-9 text-white">
                  Descubre todo lo que emprenden nuestros estudiantes
                </Text>
                <Text className="mt-3 text-base text-white">
                  Compra, descubre y apoya el talento de la comunidad basadrina.
                </Text>
                <Pressable
                  onPress={() => router.push('/buscar')}
                  className="mt-5 flex-row items-center justify-center gap-2 self-start rounded-xl bg-warn px-5 py-3 active:bg-accent-400"
                >
                  <Text className="text-base font-semibold text-ink">Explorar catálogo</Text>
                  <ArrowRight size={18} color={colors.ink} />
                </Pressable>
                <View className="mt-5 flex-row flex-wrap gap-x-5 gap-y-2">
                  <View className="flex-row items-center gap-1.5">
                    <ShieldCheck size={16} color="#ffffff" />
                    <Text className="text-sm text-white">Vendedores verificados</Text>
                  </View>
                  <View className="flex-row items-center gap-1.5">
                    <MessageCircle size={16} color="#ffffff" />
                    <Text className="text-sm text-white">Compra por WhatsApp</Text>
                  </View>
                </View>
              </Degradado>
            </View>

            <View className="px-4">
              <Text className="text-2xl font-extrabold text-navy">Recién publicado</Text>
              <Text className="text-sm text-mute">Lo último que emprenden los basadrinos</Text>
            </View>
          </View>
        }
        ListEmptyComponent={
          !cargando ? (
            <Text className="mt-6 px-4 text-center text-sm text-mute">
              {fallo
                ? 'No pudimos cargar el catálogo. Desliza hacia abajo para reintentar.'
                : supabaseConfigurado
                  ? 'Todavía no hay productos publicados.'
                  : __DEV__
                    ? 'Configura EXPO_PUBLIC_SUPABASE_URL y EXPO_PUBLIC_SUPABASE_ANON_KEY en apps/mobile/.env'
                    : 'No pudimos conectar con el servidor.'}
            </Text>
          ) : null
        }
      />
    </SafeAreaView>
  );
}
