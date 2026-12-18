import { StyleSheet, Text, View } from "react-native";
import { useState } from "react";
import useClient from "../hook/useClient";

function ClientsListScreen({ navigation }) {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("Tous");

  const clients = useClient();

  const query = search.trim().toLowerCase();
  const filteredClients = clients.filter((c) => {
    const matchesSearch =
      c.name.toLowerCase().includes(query) ||
      c.company.toLowerCase().includes(query);
    const matchesFilter = filter === "Tous" || c.status === filter;
    return matchesSearch && matchesFilter;
  });

  return (
    <View style={screenContainer}>
      <View style={styles.kpiRow}>
        <View style={[styles.kpiCard, { backgroundColor: "#2563EB" }]}>
          <Text style={styles.kpiValue}>{clients.length}</Text>
          <Text style={styles.kpiLabel}>Total Clients</Text>
        </View>
        <View style={[styles.kpiCard, { backgroundColor: "#0F172A" }]}>
          <Text style={styles.kpiValue}>
            {clients.filter((c) => c.status === "Actif").length}
          </Text>
          <Text style={styles.kpiLabel}>Clients Actifs</Text>
        </View>
      </View>

      <View style={styles.searchBox}>
        <Ionicons name="search" size={18} color="#94A3B8" />
        <TextInput
          style={styles.searchInput}
          placeholder="Rechercher un client ou une société..."
          value={search}
          onChangeText={setSearch}
        />
      </View>

      <View style={styles.filterRow}>
        {["Tous", "Actif", "Prospect"].map((tab) => (
          <TouchableOpacity
            key={tab}
            style={[
              styles.filterChip,
              filter === tab && styles.filterChipActive,
            ]}
            onPress={() => setFilter(tab)}
          >
            <Text
              style={[
                styles.filterText,
                filter === tab && styles.filterTextActive,
              ]}
            >
              {tab}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <FlatList
        data={filteredClients}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingBottom: 80 }}
        ListEmptyComponent={
          <Text style={styles.detailNotes}>Aucun client trouvé.</Text>
        }
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.clientCard}
            onPress={() =>
              navigation.navigate("ClientDetail", { client: item })
            }
          >
            <View style={styles.clientAvatar}>
              <Text style={styles.clientAvatarText}>{item.name.charAt(0)}</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.clientName}>{item.name}</Text>
              <Text style={styles.clientCompany}>{item.company}</Text>
              <Text style={styles.clientRevenue}>CA : {item.revenue}</Text>
            </View>
            <View
              style={[
                styles.statusBadge,
                {
                  backgroundColor:
                    item.status === "Actif" ? "#DCFCE7" : "#FEF3C7",
                },
              ]}
            >
              <Text
                style={[
                  styles.statusText,
                  { color: item.status === "Actif" ? "#166534" : "#92400E" },
                ]}
              >
                {item.status}
              </Text>
            </View>
          </TouchableOpacity>
        )}
      />

      <TouchableOpacity
        style={styles.fab}
        onPress={() => navigation.navigate("AddClient")}
      >
        <Ionicons name="add" size={28} color="#FFFFFF" />
      </TouchableOpacity>
    </View>
  );
}

export default ClientsListScreen;

const styles = StyleSheet.create({});
