import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
  StatusBar,
} from "react-native";
import Input from "../component/Input";
import { Ionicons } from "@expo/vector-icons";
import PrimaryButton from "../component/PrimaryButton";
import { SafeAreaView } from "react-native-safe-area-context";
import { useState } from "react";
import { useAuth } from "../context/AuthContext.jsx";
import { colors, shadows } from "../theme";

function AuthScreen() {
  const { login } = useAuth();
  const [isRegister, setIsRegister] = useState(false);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("demo@entreprise.com");
  const [password, setPassword] = useState("123456");

  const handleSubmit = () => {
    if (!email.trim() || !password.trim() || (isRegister && !fullName.trim())) {
      Alert.alert("Champs requis", "Veuillez remplir tous les champs.");
      return;
    }
    login({
      name: isRegister ? fullName.trim() : "Thomas Mercier",
      email: email.trim(),
    });
  };

  return (
    <SafeAreaView style={styles.authContainer}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.authCard}>
        <View style={styles.logoBadge}>
          <Ionicons name="briefcase" size={32} color={colors.primary} />
        </View>
        <Text style={styles.authTitle}>
          {isRegister ? "Créer un compte" : "Connexion CRM"}
        </Text>
        <Text style={styles.authSubtitle}>
          {isRegister
            ? "Inscrivez-vous pour gérer votre portefeuille clients"
            : "Accédez à votre espace professionnel"}
        </Text>

        {isRegister && (
          <Input
            placeholder="Nom complet"
            value={fullName}
            onChangeText={setFullName}
          />
        )}

        <Input
          placeholder="Adresse e-mail"
          keyboardType="email-address"
          autoCapitalize="none"
          value={email}
          onChangeText={setEmail}
        />
        <Input
          placeholder="Mot de passe"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />

        <PrimaryButton onPress={handleSubmit}>
          {isRegister ? "S'inscrire" : "Se connecter"}
        </PrimaryButton>

        <TouchableOpacity
          style={styles.switchAuthBtn}
          onPress={() => setIsRegister(!isRegister)}
        >
          <Text style={styles.switchAuthText}>
            {isRegister
              ? "Déjà un compte ? Se connecter"
              : "Pas encore de compte ? S'inscrire"}
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  authContainer: {
    flex: 1,
    backgroundColor: colors.background,
    justifyContent: "center",
    padding: 20,
  },
  authCard: {
    backgroundColor: colors.surface,
    borderRadius: 20,
    padding: 24,
    ...shadows.card
  },
  logoBadge: {
    width: 60,
    height: 60,
    borderRadius: 16,
    backgroundColor: colors.primarySoft,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 16,
  },
  authTitle: { fontSize: 24, fontWeight: "700", color: colors.text },
  authSubtitle: {
    fontSize: 14,
    color: colors.textMuted,
    marginTop: 4,
    marginBottom: 20,
  },
  switchAuthBtn: { marginTop: 16, alignItems: "center" },
  switchAuthText: { color: colors.primary, fontSize: 14, fontWeight: "600" },
});

export default AuthScreen;
