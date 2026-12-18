import { createNativeStackNavigator } from "@react-navigation/native-stack";
import ClientsListScreen from "../screens/ClientsListScreen";
import ClientDetailScreen from "../screens/ClientDetailScreen";
import AddClientScreen from "../screens/AddClientScreen";
import { stackScreenOptions } from "./option";

const Stack = createNativeStackNavigator();

function ClientsStackNavigator() {
  return (
    <Stack.Navigator screenOptions={stackScreenOptions}>
      <Stack.Screen
        name="ClientsList"
        component={ClientsListScreen}
        options={{ title: "Portefeuille Clients" }}
      />
      <Stack.Screen
        name="ClientDetail"
        component={ClientDetailScreen}
        options={{ title: "Fiche Client" }}
      />
      <Stack.Screen
        name="AddClient"
        component={AddClientScreen}
        options={{ title: "Nouveau Client" }}
      />
    </Stack.Navigator>
  );
}

export default ClientsStackNavigator;
