import axios from "axios";
import { useEffect, useState } from "react";
import {
  Button,
  StyleSheet,
  Text,
  View,
  ActivityIndicator,
  FlatList,
  RefreshControl,
} from "react-native";
import { FavorisProvider, useFavoris } from "./FavorisContext";
import { User } from "./User";


export default function App() {
  return (
    <FavorisProvider>
      <ListUsers />
    </FavorisProvider>
  );
}

const ListUsers = () => {
  const [refreshing, setRefreshing] = useState(true);
  const [users, setUsers] = useState<User[]>([]);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [filter, setFilter] = useState<string>('all');

  const { favoris, toggleFavori } = useFavoris();

  const fetchUsers = () => {
    const ctr = new AbortController();
    const loadUsers = async () => {
      setIsLoading(true);
      setErrorMsg(null);
      try {
        /*
        const res = await fetch('https://jsonplaceholder.typicode.com/users', { signal: ctr.signal });
        if (res.status !== 200) {
          throw new Error(`La requête n'a pas pu s'effectuer : ${res.status}`);
        }
        setUsers(await res.json())
        */
        const res = await axios.get<User[]>("https://jsonplaceholder.typicode.com/users", {
          signal: ctr.signal,
        });
        setUsers(res.data);
      } catch (e: unknown) {
        //if (e.name !== "AbortError") {
        //  setErrorMsg(e.message);
        //}
        if (!axios.isCancel(e)) {
          setErrorMsg(e instanceof Error ? e.message : "Erreur inconnue");
        }
      } finally {
        if (!ctr.signal.aborted) {
          setRefreshing(false);
          setIsLoading(false);
        }
      }
    };

    loadUsers();
    return () => ctr.abort();
  };

  useEffect(() => {
    return fetchUsers();
  }, []);

  if (isLoading) {
    return <ActivityIndicator size="large" />;
  }

  if (errorMsg) {
    return (
      <View style={styles.container}>
        <Text style={styles.titleError}>Erreur</Text>
        <Text style={styles.msgError}>{errorMsg}</Text>
        <Button
          title="Réessayer"
          onPress={() => fetchUsers()}
        />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text>Favoris : {favoris.length}</Text>
      <FlatList
        contentContainerStyle={{ padding: 26 }}
        data={filter === 'all' ? users : users.filter(u => favoris.includes(u.id))}
        keyExtractor={(u) => u.id.toString()}
        ItemSeparatorComponent={() => <View style={{ height: 50 }} />}
        renderItem={({ item }) => (
          <View>
            <Button
              title={favoris.includes(item.id) ? "★" : "☆"}
              onPress={() => toggleFavori(item.id)}
            />
            <Text>Id : {item.id}</Text>
            <Text>Nom : {item.name}</Text>
            <Text>Email : {item.email}</Text>
            <Text>Téléphone : {item.phone}</Text>
            <Text>Entreprise : {item.company.name}</Text>
          </View>
        )}
        ListHeaderComponent={() => (
          <>
            <Button title={filter === 'all' ? 'Tous' : 'Favoris'} onPress={() => setFilter(filter === 'all' ? 'favoris' : 'all')} />
          </>
        )}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={() => { fetchUsers(); }} />
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 26,
  },
  titleError: {
    color: '#ff0000',
    fontSize: 16
  },
  msgError: {
    color: '#ff0000'
  }
});

/*
Pourquoi ne peut-on pas rendre la fonction passée à useEffect directement async ?
useEffect attend un callback avec un type de retour void | Destructor, avec un async, on retourne automatiquement une promesse

Quel problème résout useContext par rapport au passage de props de parent en enfant ?
Il résout le problème de transmission en chaîne et évite de propagé un objet / fonction, il permet par conséquent de créer un code plus lisible et propre

Pourquoi AsyncStorage ne stocke-t-il que des chaînes de caractères, et que faut-il faire pour un tableau ?
Il se relaie sur le système de sérialization / désérialization pour pourvoir être plus flexible et simple à utiliser
Pour un tableau, c'est comme pour les autres objets, on doit le convertir en chaîne de caractères via JSON.stringify() puis utiliser AsyncStorage.setItem().

Quel bénéfice concret apporte TypeScript quand on utilise des données venant d'une API ?
Le bénéfice est de pouvoir contrôler ce que l'on récupère et donc si l'API change, TS le détectera automatiquement alors que JS a une chance de ne pas détecter l'erreur.
*/