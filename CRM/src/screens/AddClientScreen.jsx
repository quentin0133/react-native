import { StyleSheet, Text, View } from 'react-native'
import React, { useState } from 'react'

function AddClientScreen({ navigation, onAddClient }) {
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [revenue, setRevenue] = useState('');
  const [status, setStatus] = useState('Prospect');
  const [notes, setNotes] = useState('');

  const handleSave = () => {
    if (!name.trim() || !company.trim()) {
      Alert.alert('Erreur', 'Le nom et la société sont obligatoires.');
      return;
    }
    onAddClient({
      id: Date.now().toString(),
      name: name.trim(),
      company: company.trim(),
      email: email.trim() || 'non-renseigne@client.com',
      phone: phone.trim() || '+33 6 -- -- -- --',
      revenue: revenue.trim() ? `${revenue.trim()} €` : '0 €',
      status,
      notes: notes.trim(),
    });
    navigation.goBack();
  };

  return (
    <ScrollView style={screenContainer} keyboardShouldPersistTaps="handled">
      <Text style={styles.formLabel}>Nom *</Text>
      <Input value={name} onChangeText={setName} placeholder="Nom complet" />

      <Text style={styles.formLabel}>Société *</Text>
      <Input value={company} onChangeText={setCompany} placeholder="Société" />

      <Text style={styles.formLabel}>E-mail</Text>
      <Input
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
        placeholder="client@exemple.com"
      />

      <Text style={styles.formLabel}>Téléphone</Text>
      <Input
        value={phone}
        onChangeText={setPhone}
        keyboardType="phone-pad"
        placeholder="+33 6 00 00 00 00"
      />

      <Text style={styles.formLabel}>Chiffre d'affaires (€)</Text>
      <Input
        value={revenue}
        onChangeText={setRevenue}
        keyboardType="numeric"
        placeholder="5000"
      />

      <Text style={styles.formLabel}>Statut</Text>
      <View style={styles.filterRow}>
        {['Prospect', 'Actif'].map((s) => (
          <TouchableOpacity
            key={s}
            style={[styles.filterChip, status === s && styles.filterChipActive]}
            onPress={() => setStatus(s)}
          >
            <Text style={[styles.filterText, status === s && styles.filterTextActive]}>{s}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.formLabel}>Notes</Text>
      <Input
        style={{ height: 80, textAlignVertical: 'top' }}
        value={notes}
        onChangeText={setNotes}
        multiline
        placeholder="Informations complémentaires..."
      />

      <PrimaryButton style={{ marginBottom: 40 }} onPress={handleSave}>
        Enregistrer
      </PrimaryButton>
    </ScrollView>
  );
}

export default AddClientScreen

const styles = StyleSheet.create({})