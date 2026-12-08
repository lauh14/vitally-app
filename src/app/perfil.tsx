import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { formatarData, useConsultas } from "../context/ConsultasContext";
import { useUsuario } from "../context/UsuarioContext";

export default function Perfil() {
  const { usuario, sair } = useUsuario();
  const { consultas } = useConsultas();
  const paciente = usuario ?? { nome: "Paciente", email: "" };
  const proximas = consultas.slice(0, 3);

  return (
    <SafeAreaView style={styles.safeArea} edges={["top"]}>
      <ScrollView style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={28} color="#4d818b" />
          </TouchableOpacity>

          <Ionicons name="person-circle-outline" size={30} color="#4d818b" />
        </View>

        <Text style={styles.titulo}>Meu perfil</Text>

        <View style={styles.perfilCard}>
          <Ionicons name="person-circle" size={85} color="#4d818b" />

          <Text style={styles.nome}>{paciente.nome}</Text>

          <Text style={styles.email}>{paciente.email}</Text>
        </View>

        <Text style={styles.subtitulo}>Dados pessoais</Text>

        <View style={styles.dadosCard}>
          <View style={styles.dado}>
            <Text style={styles.label}>Nome completo</Text>
            <Text style={styles.valor}>{paciente.nome}</Text>
          </View>

          <View style={styles.linha} />

          <View style={styles.dado}>
            <Text style={styles.label}>E-mail</Text>
            <Text style={styles.valor}>{paciente.email}</Text>
          </View>
        </View>

        <Text style={styles.subtitulo}>Próximas consultas</Text>

        <View style={styles.dadosCard}>
          {proximas.length === 0 ? (
            <Text style={styles.semConsultas}>
              Você ainda não tem consultas agendadas.
            </Text>
          ) : (
            proximas.map((c, i) => (
              <View key={c.id}>
                {i > 0 && <View style={styles.linha} />}
                <View style={styles.dado}>
                  <Text style={styles.valor}>{c.especialidade}</Text>
                  <Text style={styles.consultaInfo}>
                    {formatarData(c.data)} às {c.horario}
                  </Text>
                  <Text style={styles.consultaInfo}>{c.posto}</Text>
                </View>
              </View>
            ))
          )}
        </View>

        <TouchableOpacity
          style={styles.botao}
          onPress={() => router.push("/consultas")}
        >
          <Ionicons name="calendar-outline" size={28} color="#4d818b" />

          <View style={styles.botaoTexto}>
            <Text style={styles.botaoTitulo}>Minhas consultas</Text>
            <Text style={styles.botaoDescricao}>
              {consultas.length === 0
                ? "Visualize suas consultas agendadas."
                : `${consultas.length} consulta${consultas.length > 1 ? "s" : ""} agendada${consultas.length > 1 ? "s" : ""}.`}
            </Text>
          </View>

          <Ionicons name="chevron-forward" size={22} color="#4d818b" />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.sair}
          onPress={() => {
            Alert.alert("Sair da conta", "Deseja realmente sair?", [
              { text: "Cancelar", style: "cancel" },
              {
                text: "Sair",
                onPress: () => {
                  sair();
                  router.replace("/login");
                },
              },
            ]);
          }}
        >
          <Ionicons name="log-out-outline" size={24} color="#c65b5b" />

          <Text style={styles.textoSair}>Sair da conta</Text>
        </TouchableOpacity>
      </ScrollView>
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
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 25,
  },

  titulo: {
    fontSize: 25,
    fontWeight: "bold",
    color: "#4d818b",
    marginBottom: 20,
  },

  perfilCard: {
    backgroundColor: "#cff5ff",
    borderRadius: 15,
    padding: 20,
    alignItems: "center",
    marginBottom: 25,
  },

  nome: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#4d818b",
    marginTop: 10,
  },

  email: {
    fontSize: 14,
    color: "#4d818b",
    marginTop: 5,
  },

  subtitulo: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#4d818b",
    marginBottom: 12,
  },

  dadosCard: {
    backgroundColor: "#ffffff",
    borderRadius: 15,
    padding: 18,
    marginBottom: 20,
  },

  dado: {
    paddingVertical: 10,
  },

  label: {
    fontSize: 13,
    color: "#888",
  },

  valor: {
    fontSize: 15,
    color: "#4d818b",
    fontWeight: "600",
    marginTop: 5,
  },

  linha: {
    height: 1,
    backgroundColor: "#e6eeee",
  },

  consultaInfo: {
    fontSize: 13,
    color: "#777",
    marginTop: 3,
  },

  semConsultas: {
    fontSize: 14,
    color: "#777",
  },

  botao: {
    backgroundColor: "#ffffff",
    padding: 18,
    borderRadius: 15,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 15,
  },

  botaoTexto: {
    flex: 1,
    marginLeft: 12,
  },

  botaoTitulo: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#4d818b",
  },

  botaoDescricao: {
    fontSize: 12,
    color: "#777",
    marginTop: 5,
  },

  sair: {
    backgroundColor: "#ffffff",
    padding: 18,
    borderRadius: 15,
    flexDirection: "row",
    alignItems: "center",
    marginTop: 10,
    marginBottom: 25,
  },

  textoSair: {
    color: "#c65b5b",
    fontWeight: "bold",
    fontSize: 15,
    marginLeft: 12,
  },
});
