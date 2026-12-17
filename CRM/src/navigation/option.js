import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme';

export const stackScreenOptions = {
  headerStyle: { backgroundColor: colors.surface },
  headerTintColor: colors.text,
  headerTitleStyle: { fontWeight: '700' },
};

export const tabScreenOptions = {
  headerShown: false,
  tabBarActiveTintColor: colors.primary,
  tabBarInactiveTintColor: colors.textMuted,
};

export const tabIcon = (name) => ({
  tabBarIcon: ({ color, size }) => <Ionicons name={name} size={size} color={color} />,
});