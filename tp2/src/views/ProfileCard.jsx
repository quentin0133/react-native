import { StyleSheet, Image, Text, View, Button } from 'react-native';

export default function ProfileCard() {
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Image source={{ uri: 'https://picsum.photos/200' }} style={styles.image} />
        <Text style={styles.name}>Nom : Quentin YAHIA</Text>
        <Text style={styles.field}>Filière : AIDB</Text>
        <View style={styles.buttons}>
          <Button title='Appeler' />
          <Button title='Message' />
          <Button title='Suivre' />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 25,
    shadowRadius: 1
  },
  card: {
    padding: 10,
    alignItems: 'center',
    justifyContent: 'center',
    borderColor: '#000',
    borderWidth: 2
  },
  image: {
    width: 100,
    height: 100,
    borderRadius: 75,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 10,
  },
  name: {
    fontWeight: 'bold'
  },
  field: {
    color: '#7c7c7c'
  },
  buttons: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 10
  }
});
