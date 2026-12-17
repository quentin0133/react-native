import { useState } from 'react';
import { StyleSheet, Text, View, TextInput, ScrollView, Button } from 'react-native';

export default function Registration() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [pwd, setPwd] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState(false);

  const checkForm = () => {
    if (name.trim() && pwd.trim() && email.trim()) {
      setMessage(`Bienvenue, ${name}`);
      setError(false)
    }
    else {
      setMessage('Les champs doivent être remplis')
      setError(true)
    }
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.form}>
            <Text style={styles.label}>Nom :</Text>
            <TextInput placeholder='Saisir le nom' value={name} onChangeText={setName} />
        </View>
        <View style={styles.form}>
            <Text style={styles.label}>Email :</Text>
            <TextInput placeholder="Saisir l'email" keyboardType='email-address' value={email} onChangeText={setEmail} />
        </View>
        <View style={styles.form}>
            <Text style={styles.label}>Mot de passe :</Text>
            <TextInput placeholder='Saisir le mot de passe' secureTextEntry={true} value={pwd} onChangeText={setPwd} />
        </View>
        <Button title='Valider' onPress={() => checkForm()} />
        <Text style={error ? {color: '#ff0000'} : {color: '#00ff0d'}}>{message}</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  form: {
    flexDirection: 'row'
  },
  label: {
    verticalAlign: 'middle'
  }
});
