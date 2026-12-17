import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';

export default function App() {
  const [total, setTotal] = useState(0);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Bonjour, je m'appelle Quentin</Text>
      <Text style={styles.title}>Bordeaux</Text>
      <Compteur titre="Pommes" pas={1} setTotal={setTotal} />
      <Compteur titre="Oranges" pas={5} setTotal={setTotal} />
      <Compteur titre="Bananes" pas={10} setTotal={setTotal} />
      <Text>Total : {total}</Text>
      <Timer />
      <StatusBar style="auto" />
    </View>
  );
}

function Compteur({titre, pas, setTotal}) {
  const [compteur, setCompteur] = useState(0);

  const increment = () => {
    setTotal(t => t + pas);
    setCompteur(c => c + pas);
  }

  const decrement = () => {
    setTotal(t => t - pas);
    setCompteur(c => c - pas);
  }

  const reset = () => {
    setTotal(t => t - compteur);
    setCompteur(0);
  }

  return (
    <View>
      <Text style={styles.compteurTitle}>{titre} : {compteur}</Text>
      <View style={styles.compteurButton}>
        <Button title='Incrémenter' onPress={() => increment()} />
        <Button title='Décrémenter' onPress={() => decrement()} />
        <Button title='Rénitialiser à 0' onPress={() => reset()} />
      </View>
      {
        compteur >= 10 ? (<Text style={{ margin: 'auto' }}>Bravo!</Text>) : null
      }
    </View>
  )
}

function Timer() {
  const [time, setTime] = useState(0);

  useEffect(() => {
    const intervalId = setInterval(() => setTime((t) => t + 0.1), 100);

    return () => clearInterval(intervalId);
  }, [])

  return (
    <>
      <Text>Temps : {time.toFixed(2)}</Text>
    </>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 25
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#ff0000'
  },
  compteurTitle: {
    textAlign: 'center',
    fontSize: 18,
    fontWeight: 'bold',
    margin: '15px 15px'
  },
  compteurButton: {
    flexDirection: 'row',
    gap: 10
  }
});

/*
Quelle différence y a-t-il entre une prop et un state ?
Deux fonction différentes, l'une permet de passer des propriétés au travers d'un composant (parent à un enfant), le state permet de garder en mémoire la valeur même si react
"raffraîchit" la page, si on l'associe au fonction d'un props, il permet de transmettre des informations au parent (en donnant le set du state)

Que se passe-t-il si on oublie le tableau de dépendances de useEffect ?
Il ne fonctionne pas, du coup, la page appelle la méthode stocker autant de fois qu'il va raffraîchir, ici, comme on utilise une set d'un state, il va boucler à l'infini

Pourquoi utilise-t-on View et Text au lieu de div et p ?
Expo ne supporte pas le html
*/