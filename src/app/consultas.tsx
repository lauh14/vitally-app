import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Alert } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { formatarData, useConsultas } from "../context/ConsultasContext";

export default function Consultas() {

  const { consultas, cancelar } = useConsultas();

  function cancelarConsulta(id: string) {

    Alert.alert(
      'Cancelar consulta',
      'Deseja realmente cancelar esta consulta?',
      [
        {
          text: 'Não',
          style: 'cancel'
        },
        {
          text: 'Sim, cancelar',
          onPress: async () => {
            await cancelar(id);
            Alert.alert('Consulta cancelada!');
          }
        }
      ]
    );

  }

  return (

    <SafeAreaView style={styles.safeArea} edges={["top"]}>
      <ScrollView style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={28} color="#4d818b" />
          </TouchableOpacity>

          <Text style={styles.headerTitulo}>Vitally</Text>
          <Ionicons name="calendar-outline" size={28} color="#4d818b" />
        </View>
        <Text style={styles.titulo}>
          Minhas consultas
        </Text>
        <Text style={styles.subtitulo}>
          Confira suas consultas agendadas.
        </Text>

        {consultas.length > 0 ? (

          consultas.map((consulta) => (

            <View key={consulta.id} style={styles.card}>

              <View style={styles.cardHeader}>

                <Text style={styles.cardTitulo}>
                  Consulta agendada
                </Text>

                <View style={styles.status}>
                  <Text style={styles.statusTexto}>
                    Agendada
                  </Text>
                </View>

              </View>

              <View style={styles.linha} />

              <Text style={styles.especialidade}>
                {consulta.especialidade}
              </Text>

              <View style={styles.informacao}>
                <Ionicons name="location-outline" size={20} color="#4d818b" />
                <Text style={styles.texto}>
                  {consulta.posto}
                </Text>
              </View>

              <View style={styles.informacao}>
                <Ionicons name="calendar-outline" size={20} color="#4d818b" />
                <Text style={styles.texto}>
                  {formatarData(consulta.data)}
                </Text>
              </View>

              <View style={styles.informacao}>
                <Ionicons name="time-outline" size={20} color="#4d818b" />
                <Text style={styles.texto}>
                  {consulta.horario}
                </Text>
              </View>

              <TouchableOpacity
                style={styles.botaoCancelar}
                onPress={() => cancelarConsulta(consulta.id)}
              >
                <Text style={styles.textoCancelar}>
                  Cancelar consulta
                </Text>
              </TouchableOpacity>

            </View>

          ))

        ) : (

          <View style={styles.vazio}>

            <Ionicons
              name="calendar-clear-outline"
              size={55}
              color="#74A8B3"
            />

            <Text style={styles.vazioTitulo}>
              Nenhuma consulta agendada
            </Text>

            <Text style={styles.vazioTexto}>
              Você ainda não possui consultas agendadas.
            </Text>

            <TouchableOpacity
              style={styles.botaoAgendar}
              onPress={() => router.push('/agendamento')}
            >
              <Text style={styles.textoAgendar}>
                Agendar consulta
              </Text>
            </TouchableOpacity>

          </View>

        )}

      </ScrollView>

    </SafeAreaView>

  );

}

const styles = StyleSheet.create({

  safeArea: {
    flex: 1,
    backgroundColor: '#cff5ff'
  },

  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#e6ffee'
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 25
  },

  headerTitulo: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#4d818b'
  },

  titulo: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#4d818b'
  },

  subtitulo: {
    fontSize: 14,
    color: '#777',
    marginTop: 8,
    marginBottom: 25
  },

  card: {
    backgroundColor: '#ffffff',
    padding: 18,
    borderRadius: 15,
    marginBottom: 18,
    borderWidth: 1,
    borderColor: '#cff5ff'
  },

  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },

  cardTitulo: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#4d818b'
  },

  status: {
    backgroundColor: '#d8f5df',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 15
  },

  statusTexto: {
    color: '#38834b',
    fontSize: 12,
    fontWeight: 'bold'
  },

  linha: {
    height: 1,
    backgroundColor: '#e6eeee',
    marginVertical: 15
  },

  especialidade: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#4d818b',
    marginBottom: 15
  },

  informacao: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    gap: 10
  },

  texto: {
    fontSize: 14,
    color: '#555',
    flex: 1
  },

  botaoCancelar: {
    borderWidth: 1,
    borderColor: '#c65b5b',
    padding: 12,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 12
  },

  textoCancelar: {
    color: '#c65b5b',
    fontWeight: 'bold'
  },

  vazio: {
    backgroundColor: '#ffffff',
    padding: 25,
    borderRadius: 15,
    alignItems: 'center',
    marginTop: 20
  },

  vazioTitulo: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#4d818b',
    marginTop: 15
  },

  vazioTexto: {
    fontSize: 13,
    color: '#777',
    textAlign: 'center',
    marginTop: 8
  },

  botaoAgendar: {
    backgroundColor: '#4d818b',
    padding: 14,
    borderRadius: 10,
    marginTop: 20,
    width: '100%',
    alignItems: 'center'
  },

  textoAgendar: {
    color: '#ffffff',
    fontWeight: 'bold'
  }

});
