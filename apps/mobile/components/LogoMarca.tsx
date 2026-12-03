import { Text, View } from 'react-native';
import { ShoppingBag } from 'lucide-react-native';
import { colors } from '@emprende/ui';
import { Degradado } from './Degradado';

/** Logotipo de MarketJBG: icono de bolsa sobre degradado azul + nombre en dos tonos (diseño de Figma Make). */
export function LogoMarca({ tono = 'claro' }: { tono?: 'claro' | 'oscuro' }) {
  return (
    <View className="flex-row items-center gap-2">
      <Degradado colores={[colors.sky, colors.brand]} className="h-9 w-9 items-center justify-center rounded-xl">
        {/* El icono va dentro de un View: en la web un <svg> suelto queda debajo del degradado (que es absoluto). */}
        <View>
          <ShoppingBag size={19} color="#ffffff" />
        </View>
      </Degradado>
      <Text className={`text-xl font-extrabold tracking-tight ${tono === 'oscuro' ? 'text-white' : 'text-navy'}`}>
        Market<Text className={tono === 'oscuro' ? 'text-sky' : 'text-brand2'}>JBG</Text>
      </Text>
    </View>
  );
}
