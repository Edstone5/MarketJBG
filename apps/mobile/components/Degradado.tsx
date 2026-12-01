import { useId, type ReactNode } from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import Svg, { Defs, LinearGradient, Rect, Stop } from 'react-native-svg';

interface Props {
  /** Colores del degradado, del primero (arriba a la izquierda) al último (abajo a la derecha). */
  colores: readonly string[];
  /** `diagonal` (por defecto) como el héroe del diseño; `horizontal` para franjas. */
  direccion?: 'diagonal' | 'horizontal';
  className?: string;
  style?: StyleProp<ViewStyle>;
  children?: ReactNode;
}

/**
 * Fondo con degradado hecho con react-native-svg (ya instalado), para no añadir dependencias nativas.
 * Los hijos deben ser `View`/`Text` (no iconos `<svg>` sueltos): en la web quedarían debajo del degradado.
 */
export function Degradado({ colores, direccion = 'diagonal', className, style, children }: Props) {
  const id = `degradado${useId().replace(/[^a-zA-Z0-9]/g, '')}`;
  const fin = direccion === 'diagonal' ? { x2: '1', y2: '1' } : { x2: '1', y2: '0' };

  return (
    <View className={`overflow-hidden ${className ?? ''}`} style={style}>
      {/* width/height explícitos: en la web un <svg> sin medidas usa 300×150 aunque esté en absoluteFill. */}
      <Svg width="100%" height="100%" style={StyleSheet.absoluteFill} pointerEvents="none">
        <Defs>
          <LinearGradient id={id} x1="0" y1="0" x2={fin.x2} y2={fin.y2}>
            {colores.map((color, indice) => (
              <Stop key={`${color}-${indice}`} offset={indice / (colores.length - 1)} stopColor={color} />
            ))}
          </LinearGradient>
        </Defs>
        <Rect x="0" y="0" width="100%" height="100%" fill={`url(#${id})`} />
      </Svg>
      {children}
    </View>
  );
}
