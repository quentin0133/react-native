import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

function ClientDetailScreen({ route, navigation, onDeleteClient }) {
  const { client } = route.params;

  const confirmDelete = () => {
    Alert.alert('Supprimer le client', `Voulez-vous vraiment supprimer ${client.name} ?`, [
      { text: 'Annuler', style: 'cancel' },
      {
        text: 'Supprimer',
        style: 'destructive',
        onPress: () => {
          onDeleteClient(client.id);
          navigation.goBack();
        },
      },
    ]);
  };

  return (
    <ScrollView style={styles.screenContainer}>
      <View style={styles.detailHeader}>
        <View style={styles.detailAvatar}>
          <Text style={styles.detailAvatarText}>{client.name.charAt(0)}</Text>
        </View>
        <Text style={styles.detailName}>{client.name}</Text>
        <Text style={styles.detailCompany}>{client.company}</Text>
      </View>

      <View style={styles.detailCard}>
        <Text style={styles.detailLabel}>Coordonnées</Text>
        <Text style={styles.detailRow}>📧 {client.email}</Text>
        <Text style={styles.detailRow}>📞 {client.phone}</Text>
        <Text style={styles.detailRow}>💰 Chiffre d'affaires : {client.revenue}</Text>
        <Text style={styles.detailRow}>🏷️ Statut : {client.status}</Text>
      </View>

      <View style={styles.detailCard}>
        <Text style={styles.detailLabel}>Notes de suivi</Text>
        <Text style={styles.detailNotes}>{client.notes || 'Aucune note enregistrée.'}</Text>
      </View>

      <TouchableOpacity style={styles.deleteBtn} onPress={confirmDelete}>
        <Text style={styles.deleteBtnText}>Supprimer ce client</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

export default ClientDetailScreen

const styles = StyleSheet.create({})