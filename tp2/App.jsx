import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useEffect, useState } from 'react';
import { FlatList, StyleSheet, View, Text, Pressable, TextInput, ScrollView, Button } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useDebounce } from './src/hooks/useDebounce'
import ProfileCard from './src/views/ProfileCard';
import Registration from './src/views/Registration';

const Stack = createNativeStackNavigator();

export default function App() {
  
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName='Accueil'>
        <Stack.Screen name='Accueil' component={Home} />
        <Stack.Screen name='Détails' component={Details} options={({route}) => ({ title: route.params.product.name })} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

function Home({ navigation }) {
  const [searchProduct, setSearchProduct] = useState('');

  const [products, setProducts] = useState([]);
  const [productsFiltered, setProductFiltered] = useState([]);
  const [users, setUsers] = useState([]);

  const [errorMsg, setErrorMsg] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const [currentList, setCurrentList] = useState('product')
  
  const debouncedSearch = useDebounce(searchProduct, 500);
  const insets = useSafeAreaInsets();

  const fetchUsers = () => {
    const ctr = new AbortController();
    const loadUsers = async () => {
      setIsLoading(true);
      try {
        const res = await fetch('https://fakestoreapi.com/users', { signal: ctr.signal });
        if (res.status !== 200) {
          throw new Error(`La requête n'a pas pu s'effectuer : ${res.status}`);
        }
        setUsers(await res.json())
      }
      catch(e) {
        if (e.name !== 'AbortError') {
          setErrorMsg(e.message)
        }
      }
      finally {
        if (!ctr.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    loadUsers();
    return () => ctr.abort();
  }

  const fetchProducts = () => {
    const ctr = new AbortController();
    const loadProducts = async () => {
      setIsLoading(true);
      try {
        const res = await fetch('https://fakestoreapi.com/products', { signal: ctr.signal });
        if (res.status !== 200) {
          throw new Error(`La requête n'a pas pu s'effectuer : ${res.status}`);
        }
        setProducts(await res.json())
      }
      catch(e) {
        if (e.name !== 'AbortError') {
          setErrorMsg(e.message)
        }
      }
      finally {
        if (!ctr.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    loadProducts();
    return () => ctr.abort();
  }

  useEffect(() => {
    return fetchUsers() && fetchProducts();
  }, [])

  useEffect(() => {
    if (debouncedSearch !== '') {
      setProductFiltered(
        products.filter(p =>
          p.title.toLowerCase().includes(debouncedSearch.toLowerCase())
        )
      );
    }
    else {
      setProductFiltered(products);
    }
  }, [products, debouncedSearch]);

return (
  <FlatList
    style={styles.page}
    contentContainerStyle={{ padding: 16, paddingBottom: 16 + insets.bottom }}
    data={currentList === 'product' ? productsFiltered : users}
    keyExtractor={p => p.id.toString()}
    renderItem={({ item, index }) => currentList === 'product' ? (
        <ProductElement product={item} navigation={navigation} index={index} />
      ) : (
        <UserElement user={item} index={index} />
      )
    }
    ListHeaderComponent={
      <View style={{ gap: 12, marginBottom: 16 }}>
        <ProfileCard />
        <Registration />
        <TextInput
          style={{ height: 50, borderWidth: 1, borderColor: '#999', borderRadius: 6, paddingHorizontal: 10 }}
          placeholder="Recherche..."
          value={searchProduct}
          onChangeText={setSearchProduct}
        />
        <View style={{flexDirection: 'row', gap: 5, justifyContent: 'center'}}>
          <Button title='Produit' onPress={() => setCurrentList('product')} />
          <Button title='Utilisateur' onPress={() => setCurrentList('user')} />
        </View>
        {isLoading && <Text>Chargement...</Text>}
        {errorMsg !== null && <Text>Erreur : {errorMsg}</Text>}
      </View>
    }
  />
);
}

function ProductElement({ product, navigation, index }) {
  return (
    <Pressable 
      onPress={() => navigation.navigate('Détails', { product })}
      style={({ pressed }) => [styles.tableElement, index === 0 && { borderTopWidth: 1 }, pressed && { opacity: 0.5 }]}
    >
      <View>
        <Text><Text style={styles.label}>Nom :</Text> {product.title}</Text>
        <Text><Text style={styles.label}>Prix :</Text> {parseFloat(product.price).toFixed(2)} €</Text>
      </View>
    </Pressable>
  )
}

function UserElement({ user, index }) {
  return (
    <View style={[styles.tableElement, index === 0 && { borderTopWidth: 1 }]}>
      <Text><Text style={styles.label}>Pseudo :</Text> {user.username}</Text>
      <Text><Text style={styles.label}>Email :</Text> {user.email}</Text>
    </View>
  )
}

function Details({ route }) {
  const { product } = route.params
  
  return (
    <View style={styles.page}>
      <Text><Text style={styles.label}>Nom : </Text>{ product.title }</Text>
      <Text><Text style={styles.label}>Prix : </Text>{ parseFloat(product.price).toFixed(2) } €</Text>
      <Text><Text style={styles.label}>Description : </Text>{ product.description }</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  button: {
    marginVertical: 'auto'
  },
  tableElement: {
    padding: 10,
    borderBottomWidth: 1,
    borderLeftWidth: 1,
    borderRightWidth: 1
  },
  label: {
    fontWeight: 'bold'
  },
  page: {
    padding: 15
  }
});

/*
Pourquoi utilise-t-on FlatList plutôt que ScrollView pour une longue liste ?
Scrollview va récupérer tout les éléments d'un coup, FlatList va générer 10 par 10 les éléments au fure et à mesure que l'utilisateur défile

Quelle est la valeur par défaut de flexDirection en React Native, et en quoi diffère-t-elle du CSS web ?
La valeur par défaut est column et ce qui diffère du CSS web, c'est qu'on n'a pas besoin d'ajouter le display: flex pour l'utiliser

Comment un écran récupère-t-il les paramètres envoyés par l'écran précédent ?
Un écran récupère les paramètres d'un écran précédent en utilisant le route qui contient params, contenant lui-même les objets envoyés par la page précédentes
*/