import { Pressable, Text, View } from 'react-native';
import { Image } from 'expo-image';
import { router } from 'expo-router';
import { BadgeCheck } from 'lucide-react-native';
import { colors } from '@emprende/ui';

export interface ProductoCatalogo {
  id: string;
  tipo?: string;
  nombre: string;
  precio: number;
  imagenes: string[];
  emprendimiento: { id: string; nombre: string; logo_url: string | null } | null;
}

const formatoPEN = new Intl.NumberFormat('es-PE', { style: 'currency', currency: 'PEN' });

export function ProductCard({ producto }: { producto: ProductoCatalogo }) {
  const esServicio = producto.tipo === 'servicio';

  return (
    <Pressable
      onPress={() => router.push(`/producto/${producto.id}`)}
      className="w-[48%] overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm"
    >
      <View className="aspect-[4/3] w-full bg-tint">
        {producto.imagenes[0] ? (
          <Image
            source={{ uri: producto.imagenes[0] }}
            style={{ width: '100%', height: '100%' }}
            contentFit="cover"
          />
        ) : (
          <View className="flex-1 items-center justify-center">
            <Text className="text-xs text-mute">Sin foto</Text>
          </View>
        )}
        {producto.tipo && (
          <View className="absolute bottom-2 left-2 rounded-full bg-white/90 px-2.5 py-1">
            <Text className="text-[11px] font-semibold text-brand">{esServicio ? 'Servicio' : 'Producto'}</Text>
          </View>
        )}
      </View>

      <View className="p-3">
        <Text numberOfLines={2} className="min-h-[2.5rem] text-sm font-semibold leading-snug text-ink">
          {producto.nombre}
        </Text>
        {producto.emprendimiento && (
          <View className="mt-1 flex-row items-center gap-1">
            <Text numberOfLines={1} className="shrink text-xs text-mute">
              {producto.emprendimiento.nombre}
            </Text>
            <BadgeCheck size={14} color={colors.brand2} />
          </View>
        )}
        <Text className="mt-2 text-lg font-extrabold text-navy">{formatoPEN.format(producto.precio)}</Text>
      </View>
    </Pressable>
  );
}
