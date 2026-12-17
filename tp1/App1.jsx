import{
  View,
  Image,
  StyleSheet,
  Text,
  Button
} from 'react-native';

function App(){

  return(

    <View style={styles.container}>
      <View style={styles.profile}>
        <Image source={ require('./assets/photo.png') } style={styles.photo} />
        <View style={styles.description}>
          <Text>Nom: YAHIA</Text>
          <Text>Prénom: Quentin</Text>
          <Text>Formation: AIDB</Text>
          <Text>Email: quentin.yahia.pro@gmail.com</Text>
        </View>
      </View>
      <View style={styles.contact}>
        <Button title='Contacter' />
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex:1,
    justifyContent: 'center',
    alignContent: 'center',
    gap: 25
  },
  title: {
    fontSize:25,
    fontWeight:'bold',
    color:'#ead279'
  },
  subtitle: {
    fontSize:16,
    marginTop:15
  },
  school: {
    fontSize:16,
    marginTop:15,
    fontWeight:'bold'
  },
  student: {
    marginTop:10,
    fontWeight:'bold'
  },
  photo: {
    borderRadius: 75,
    width: 150,
    height: 150,
    alignSelf: 'center',
    resizeMode: 'contain'
  },
  profile: {
    width: '90%',
    height: '70%',
    paddingHorizontal: 10,
    paddingVertical: 10,
    marginHorizontal: 'auto',
    borderWidth: 2,
    borderColor: '#000'
  },
  description: {
    marginVertical: 10,
    alignSelf: 'stretch'
  },
  contact: {
    width: '50%',
    marginHorizontal: 'auto'
  }
}); 


export default App;