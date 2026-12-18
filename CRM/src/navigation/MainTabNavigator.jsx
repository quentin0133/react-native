import ProfileScreen from '../screens/ProfileScreen';
import ClientsStackNavigator from './ClientsStackNavigator';
import { tabScreenOptions } from './option';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

const Tab = createBottomTabNavigator();

function MainTabNavigator() {
  return (
    <Tab.Navigator screenOptions={tabScreenOptions}>
      <Tab.Screen name="ClientsTab" component={ClientsStackNavigator} options={{ title: 'Clients' }} />
      <Tab.Screen name="ProfilTab" component={ProfileScreen} options={{ title: 'Mon Compte', headerShown: true, headerTitle: 'Profil' }} />
    </Tab.Navigator>
  );
}

export default MainTabNavigator