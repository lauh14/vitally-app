import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useUsuario } from "../context/UsuarioContext";

export default function Home() {
  const { usuario } = useUsuario();
  const primeiroNome = usuario?.nome.split(" ")[0] ?? "paciente";

  return (
    <SafeAreaView style={styles.safeArea} edges={["top"]}>
      <View style={styles.container}>
        {/* CABEÇALHO */}
        <View style={styles.header}>
          <Image
            source={require("../assets/img/download.png")}
            style={styles.img}
          />

          <TouchableOpacity
            style={styles.perfil}
            onPress={() => router.push("/perfil")}
          >
            <Ionicons name="person-circle-outline" size={35} color="#4d818b" />
          </TouchableOpacity>
        </View>

        <Text style={styles.titulo}>Olá, {primeiroNome}!</Text>

        <Text style={styles.subtitulo}>Como podemos cuidar de você hoje?</Text>

        <Text style={styles.menuTitulo}>Acesse nossos serviços</Text>

        <TouchableOpacity
          style={styles.card}
          onPress={() => router.push("/agendamento")}
        >
          <Ionicons name="calendar-outline" size={35} color="#4d818b" />

          <View style={styles.cardTexto}>
            <Text style={styles.cardTitulo}>Agendar consulta</Text>
            <Text style={styles.cardDescricao}>
              Escolha uma data e horário para sua consulta.
            </Text>
          </View>

          <Ionicons name="chevron-forward" size={24} color="#4d818b" />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.card}
          onPress={() => router.push("/dicionario")}
        >
          <Ionicons name="medkit-outline" size={35} color="#4d818b" />

          <View style={styles.cardTexto}>
            <Text style={styles.cardTitulo}>Dicionário de medicamentos</Text>
            <Text style={styles.cardDescricao}>
              Consulte informações sobre medicamentos.
            </Text>
          </View>

          <Ionicons name="chevron-forward" size={24} color="#4d818b" />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.card}
          onPress={() => router.push("/perfil")}
        >
          <Ionicons name="person-outline" size={35} color="#4d818b" />

          <View style={styles.cardTexto}>
            <Text style={styles.cardTitulo}>Meu perfil</Text>
            <Text style={styles.cardDescricao}>
              Acesse seus dados e suas consultas agendadas.
            </Text>
          </View>

          <Ionicons name="chevron-forward" size={24} color="#4d818b" />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#cff5ff",
  },

  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#e6ffee",
  },

  header: {
    height: 120,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  img: {
    width: "65%",
    height: 90,
    resizeMode: "contain",
  },

  perfil: {
    padding: 5,
  },

  titulo: {
    fontSize: 27,
    fontWeight: "bold",
    color: "#4d818b",
    marginTop: 20,
  },

  subtitulo: {
    fontSize: 16,
    color: "#4d818b",
    marginTop: 8,
    marginBottom: 30,
  },

  menuTitulo: {
    fontSize: 19,
    fontWeight: "bold",
    color: "#4d818b",
    marginBottom: 15,
  },

  card: {
    backgroundColor: "#ffffff",
    padding: 18,
    borderRadius: 15,
    marginBottom: 15,
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#cff5ff",
  },

  cardTexto: {
    flex: 1,
    marginLeft: 15,
    marginRight: 5,
  },

  cardTitulo: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#4d818b",
  },

  cardDescricao: {
    fontSize: 12,
    color: "#777",
    marginTop: 5,
  },
});
