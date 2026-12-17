import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet
} from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AuthProvider } from './src/context/AuthContext'
import RootNavigator from './src/navigation/RootNavigator';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// --- DONNÉES INITIALES (CRM CLIENTS) ---
const INITIAL_CLIENTS = [
  {
    id: '1',
    name: 'Camille Laurent',
    company: 'TechSolutions France',
    email: 'camille@techsolutions.fr',
    phone: '+33 6 12 34 56 78',
    status: 'Actif',
    revenue: '12 500 €',
    notes: 'Contrat annuel renouvelé. Intéressée par le module mobile.',
  },
  {
    id: '2',
    name: 'Lucas Moreau',
    company: 'LogiExpress',
    email: 'l.moreau@logiexpress.com',
    phone: '+33 6 98 76 54 32',
    status: 'Prospect',
    revenue: '4 800 €',
    notes: 'Devis envoyé mardi dernier. Relance prévue vendredi.',
  },
  {
    id: '3',
    name: 'Élodie Bernard',
    company: 'Studio Créatif',
    email: 'elodie@studiocreatif.io',
    phone: '+33 7 45 67 89 10',
    status: 'Actif',
    revenue: '8 200 €',
    notes: 'Paiements réguliers. Besoin d’une refonte UI en Q2.',
  },
];

export default function App() {
  return (
    <SafeAreaProvider>
      <AuthProvider>
        <NavigationContainer>
          <RootNavigator />
        </NavigationContainer>
      </AuthProvider>
    </SafeAreaProvider>
  );
}

// ==========================================
// 5. STYLES
// ==========================================
const styles = StyleSheet.create({
  kpiRow: { flexDirection: 'row', gap: 12, marginBottom: 16 },
  kpiCard: { flex: 1, borderRadius: 16, padding: 16 },
  kpiValue: { fontSize: 26, fontWeight: '700', color: '#FFFFFF' },
  kpiLabel: { fontSize: 13, color: '#E2E8F0', marginTop: 2 },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginBottom: 12,
  },
  searchInput: { flex: 1, paddingVertical: 10, paddingLeft: 8, fontSize: 15 },
  filterRow: { flexDirection: 'row', gap: 8, marginBottom: 14 },
  filterChip: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 20,
    backgroundColor: '#E2E8F0',
  },
  filterChipActive: { backgroundColor: '#2563EB' },
  filterText: { fontSize: 13, fontWeight: '600', color: '#475569' },
  filterTextActive: { color: '#FFFFFF' },
  clientCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 14,
    borderRadius: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  clientAvatar: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: '#DBEAFE',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  clientAvatarText: { fontSize: 18, fontWeight: '700', color: '#1D4ED8' },
  clientName: { fontSize: 16, fontWeight: '700', color: '#0F172A' },
  clientCompany: { fontSize: 13, color: '#64748B', marginTop: 2 },
  clientRevenue: { fontSize: 12, fontWeight: '600', color: '#2563EB', marginTop: 4 },
  statusBadge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8 },
  statusText: { fontSize: 12, fontWeight: '700' },
  fab: {
    position: 'absolute',
    right: 20,
    bottom: 20,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#2563EB',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
  },
  detailHeader: { alignItems: 'center', marginVertical: 16 },
  detailNotes: { fontSize: 14, color: '#334155', lineHeight: 20 },
  deleteBtn: {
    backgroundColor: '#FEE2E2',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 8,
  },
  deleteBtnText: { color: '#DC2626', fontWeight: '700', fontSize: 15 },
  formLabel: { fontSize: 14, fontWeight: '600', color: '#334155', marginBottom: 6 },
});