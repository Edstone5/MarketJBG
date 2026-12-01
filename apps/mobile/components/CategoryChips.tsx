import { Pressable, ScrollView, Text } from 'react-native';
import { CATEGORIAS } from '@emprende/core';

interface Props {
  activa?: string;
  onChange: (slug: string | undefined) => void;
}

function Chip({ etiqueta, activa, onPress }: { etiqueta: string; activa: boolean; onPress: () => void }) {
  return (
    <Pressable
      onPress={onPress}
      className={`mr-2 rounded-full border px-4 py-2 ${
        activa ? 'border-brand bg-brand' : 'border-slate-200 bg-white'
      }`}
    >
      <Text className={`text-sm font-semibold ${activa ? 'text-white' : 'text-ink'}`}>{etiqueta}</Text>
    </Pressable>
  );
}

export function CategoryChips({ activa, onChange }: Props) {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false}>
      <Chip etiqueta="Todo" activa={!activa} onPress={() => onChange(undefined)} />
      {CATEGORIAS.map((categoria) => (
        <Chip
          key={categoria.slug}
          etiqueta={categoria.nombre}
          activa={activa === categoria.slug}
          onPress={() => onChange(categoria.slug)}
        />
      ))}
    </ScrollView>
  );
}
