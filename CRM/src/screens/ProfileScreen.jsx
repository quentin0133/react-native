import { StyleSheet, Text, View } from "react-native";
import React from "react";
import { useAuth } from "../context/AuthContext";

// ==========================================
// 3. ÉCRAN PROFIL & DÉCONNEXION
// ==========================================
function ProfileScreen() {
  const { user, logout } = useAuth();

  return (
    <View style={styles.profileContainer}>
      <View style={styles.detailAvatar}>
        <Text style={styles.detailAvatarText}>{user.name.charAt(0)}</Text>
      </View>
      <Text style={styles.detailName}>{user.name}</Text>
      <Text style={styles.detailCompany}>{user.email}</Text>

      <View style={[styles.detailCard, { width: "100%", marginTop: 24 }]}>
        <Text style={styles.detailLabel}>Compte</Text>
        <Text style={styles.detailRow}>Espace professionnel CRM</Text>
      </View>

      <TouchableOpacity
        style={[styles.deleteBtn, { width: "100%" }]}
        onPress={logout}
      >
        <Text style={styles.deleteBtnText}>Se déconnecter</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  detailName: { fontSize: 22, fontWeight: "700", color: "#0F172A" },
  detailCompany: { fontSize: 15, color: "#64748B", marginTop: 2 },
  detailCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    padding: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  detailLabel: {
    fontSize: 14,
    fontWeight: "700",
    color: "#64748B",
    marginBottom: 8,
  },
  detailRow: { fontSize: 15, color: "#1E293B", marginBottom: 6 },
  detailAvatar: {
    width: 76,
    height: 76,
    borderRadius: 38,
    backgroundColor: "#2563EB",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 10,
  },
  detailAvatarText: { fontSize: 30, fontWeight: "700", color: "#FFFFFF" },
  profileContainer: {
    flex: 1,
    backgroundColor: "#F8FAFC",
    alignItems: "center",
    padding: 20,
    paddingTop: 40,
  },
});

export default ProfileScreen;
