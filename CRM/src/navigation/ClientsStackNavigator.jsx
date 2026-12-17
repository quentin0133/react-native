import ClientsListScreen from "../screens/ClientsListScreen";
import { stackScreenOptions } from "./option";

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
