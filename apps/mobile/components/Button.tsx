import { Pressable, Text } from 'react-native';

interface ButtonProps {
  texto: string;
  onPress: () => void;
  disabled?: boolean;
  variante?: 'primario' | 'secundario' | 'peligro' | 'acento';
}

const ESTILOS = {
  primario: 'bg-brand active:bg-navy',
  secundario: 'border border-slate-200 bg-white active:bg-tint',
  peligro: 'bg-danger active:opacity-90',
  // Ámbar de acento del diseño; el texto va en `ink` porque blanco sobre ámbar no cumple el contraste.
  acento: 'bg-warn active:bg-accent-400',
};

const ESTILOS_TEXTO = {
  primario: 'text-white',
  secundario: 'text-ink',
  peligro: 'text-white',
  acento: 'text-ink',
};

export function Button({ texto, onPress, disabled, variante = 'primario' }: ButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      className={`items-center rounded-xl px-5 py-3.5 ${ESTILOS[variante]} ${disabled ? 'opacity-60' : ''}`}
    >
      <Text className={`text-sm font-semibold ${ESTILOS_TEXTO[variante]}`}>{texto}</Text>
    </Pressable>
  );
}
