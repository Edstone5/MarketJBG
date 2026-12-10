import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';
import '../global.css';

import { colors } from '@emprende/ui';
import { AuthProvider } from '@/providers/AuthProvider';

export { ErrorBoundary } from 'expo-router';

export const unstable_settings = {
  initialRouteName: '(tabs)',
};

export default function RootLayout() {
  return (
    <AuthProvider>
      <StatusBar style="dark" />
      <Stack
        screenOptions={{
          headerShown: false,
          headerTintColor: colors.brand,
          headerTitleStyle: { color: colors.navy, fontWeight: '700' },
          contentStyle: { backgroundColor: colors.page },
        }}
      >
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="producto/[id]" options={{ headerShown: true, title: '' }} />
        <Stack.Screen
          name="negocio/productos/nuevo"
          options={{ headerShown: true, title: 'Nueva publicación' }}
        />
        <Stack.Screen
          name="negocio/productos/[id]"
          options={{ headerShown: true, title: 'Editar publicación' }}
        />
        <Stack.Screen
          name="negocio/perfil"
          options={{ headerShown: true, title: 'Editar perfil comercial' }}
        />
        <Stack.Screen
          name="negocio/estadisticas"
          options={{ headerShown: true, title: 'Estadísticas' }}
        />
        <Stack.Screen
          name="negocio/suscripcion"
          options={{ headerShown: true, title: 'Suscripción' }}
        />
        <Stack.Screen name="login" options={{ presentation: 'modal', headerShown: true, title: 'Ingresar' }} />
        <Stack.Screen
          name="registro"
          options={{ presentation: 'modal', headerShown: true, title: 'Crear cuenta' }}
        />
        <Stack.Screen
          name="recuperar"
          options={{ presentation: 'modal', headerShown: true, title: 'Recuperar contraseña' }}
        />
      </Stack>
    </AuthProvider>
  );
}
