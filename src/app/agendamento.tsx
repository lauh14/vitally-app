import { Ionicons } from "@expo/vector-icons";
import { Picker } from "@react-native-picker/picker";
import { router } from "expo-router";
import { useMemo, useState } from "react";
import { Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View, Image } from "react-native";
import { Calendar, LocaleConfig } from "react-native-calendars";
import { SafeAreaView } from "react-native-safe-area-context";
import { formatarData, useConsultas } from "../context/ConsultasContext";

// Configuração do calendário em português
LocaleConfig.locales["pt-br"] = {
  monthNames: [
    "Janeiro",
    "Fevereiro",
    "Março",
    "Abril",
    "Maio",
    "Junho",
    "Julho",
    "Agosto",
    "Setembro",
    "Outubro",
    "Novembro",
    "Dezembro",
  ],
  monthNamesShort: [
    "Jan",
    "Fev",
    "Mar",
    "Abr",
    "Mai",
    "Jun",
    "Jul",
    "Ago",
    "Set",
    "Out",
    "Nov",
    "Dez",
  ],
  dayNames: [
    "Domingo",
    "Segunda-feira",
    "Terça-feira",
    "Quarta-feira",
    "Quinta-feira",
    "Sexta-feira",
    "Sábado",
  ],
  dayNamesShort: ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"],
  today: "Hoje",
};

LocaleConfig.defaultLocale = "pt-br";

// data de hoje no formato AAAA-MM-DD (horário local do aparelho)
function hojeISO() {
  const d = new Date();
  const mes = String(d.getMonth() + 1).padStart(2, "0");
  const dia = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${mes}-${dia}`;
}

// horários possíveis de atendimento (o dia sorteia alguns destes)
const TODOS_HORARIOS = [
  "08:00", "08:30", "09:00", "09:30", "10:00", "10:30", "11:00", "11:30",
  "14:00", "14:30", "15:00", "15:30", "16:00", "16:30", "17:00",
];

// gera horários diferentes para cada dia, posto e especialidade
// (sempre os mesmos para a mesma combinação)
function horariosDoDia(
  data: string,
  posto: string,
  especialidade: string,
  quantidade = 6,
) {
  let seed = 0;
  for (const ch of `${data}|${posto}|${especialidade}`) {
    seed = (seed * 31 + ch.charCodeAt(0)) >>> 0;
  }

  const aleatorio = () => {
    seed = (seed + 0x6d2b79f5) >>> 0;
    let t = seed;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };

  const lista = [...TODOS_HORARIOS];
  for (let i = lista.length - 1; i > 0; i--) {
    const j = Math.floor(aleatorio() * (i + 1));
    [lista[i], lista[j]] = [lista[j], lista[i]];
  }
  return lista.slice(0, quantidade).sort();
}

export default function Agendamento() {
  const { agendar, consultas } = useConsultas();
  const hoje = hojeISO();

  const [postoSelecionado, setPostoSelecionado] = useState("");
  const [especialidadeSelecionada, setEspecialidadeSelecionada] = useState("");
  const [dataSelecionada, setDataSelecionada] = useState(hoje);
  const [horarioSelecionado, setHorarioSelecionado] = useState("");

  // horários do dia/posto/especialidade escolhidos, sem os já agendados
  // (e sem os que já passaram, se for hoje)
  const horarios = useMemo(() => {
    if (!postoSelecionado || !especialidadeSelecionada) return [];

    const agora = new Date();
    const horaAtual = `${String(agora.getHours()).padStart(2, "0")}:${String(
      agora.getMinutes(),
    ).padStart(2, "0")}`;

    return horariosDoDia(
      dataSelecionada,
      postoSelecionado,
      especialidadeSelecionada,
    ).filter((h) => {
      const ocupado = consultas.some(
        (c) => c.data === dataSelecionada && c.horario === h,
      );
      const passou = dataSelecionada === hoje && h <= horaAtual;
      return !ocupado && !passou;
    });
  }, [dataSelecionada, postoSelecionado, especialidadeSelecionada, consultas, hoje]);

  async function confirmarAgendamento() {
    if (
      !postoSelecionado ||
      !especialidadeSelecionada ||
      !dataSelecionada ||
      !horarioSelecionado
    ) {
      Alert.alert(
        "Atenção",
        "Preencha todos os campos para confirmar seu agendamento.",
      );
      return;
    }

    try {
      const salvou = await agendar({
        posto: postoSelecionado,
        especialidade: especialidadeSelecionada,
        data: dataSelecionada,
        horario: horarioSelecionado,
      });

      if (!salvou) {
        Alert.alert(
          "Horário indisponível",
          "Você já tem uma consulta nesta data e horário. Escolha outro horário.",
        );
        return;
      }

      Alert.alert(
        "Agendamento confirmado!",
        `Posto: ${postoSelecionado}\nEspecialidade: ${especialidadeSelecionada}\nData: ${formatarData(dataSelecionada)}\nHorário: ${horarioSelecionado}`,
        [
          {
            text: "Ver minhas consultas",
            onPress: () => router.push("/consultas"),
          },
        ],
      );

      // mantém posto, especialidade e data para o horário agendado sumir da lista
      setHorarioSelecionado("");
    } catch {
      Alert.alert("Erro", "Não foi possível salvar a consulta. Tente novamente.");
    }
  }

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* CABEÇALHO */}
        <View style={styles.header}>
          <Image source={require('../assets/img/download.png')} style={styles.img} />
        </View>

        <Text style={styles.titulo}>Agendar Consulta</Text>

        {/* SELEÇÃO DO POSTO */}
        <View style={styles.campo}>
          <Ionicons name="business-outline" size={42} color="#4d818b" />

          <View style={styles.pickerContainer}>
            <Text style={styles.label}>Posto de Saúde</Text>

            <Picker
              selectedValue={postoSelecionado}
              onValueChange={(itemValue) => {
                setPostoSelecionado(itemValue);
                setHorarioSelecionado("");
              }}
              style={styles.picker}
            >
              <Picker.Item label="Selecione um posto" value="" />
              <Picker.Item
                label="Posto de Saúde Central"
                value="Posto de Saúde Central"
              />
              <Picker.Item
                label="UBS Jardim Planalto"
                value="UBS Jardim Planalto"
              />
              <Picker.Item
                label="UBS Vila Paulista"
                value="UBS Vila Paulista"
              />
              
            </Picker>
          </View>
        </View>

        {/* SELEÇÃO DA ESPECIALIDADE */}
        <View style={styles.campo}>
          <Ionicons name="medkit-outline" size={42} color="#4d818b" />

          <View style={styles.pickerContainer}>
            <Text style={styles.label}>Especialidade</Text>

            <Picker
              selectedValue={especialidadeSelecionada}
              onValueChange={(itemValue) => {
                setEspecialidadeSelecionada(itemValue);
                setHorarioSelecionado("");
              }}
              style={styles.picker}
            >
              <Picker.Item label="Selecione uma especialidade" value="" />
              <Picker.Item label="Clínico Geral" value="Clínico Geral" />
              <Picker.Item label="Pediatria" value="Pediatria" />
              <Picker.Item label="Cardiologia" value="Cardiologia" />
              <Picker.Item label="Ginecologia" value="Ginecologia" />
              <Picker.Item label="Dermatologia" value="Dermatologia" />
            </Picker>
          </View>
        </View>

        {/* CALENDÁRIO */}
        <View style={styles.secaoTitulo}>
          <Ionicons name="calendar-outline" size={32} color="#4d818b" />
          <Text style={styles.textoSecao}>
            Selecione uma data para sua consulta:
          </Text>
        </View>

        <View style={styles.calendarioContainer}>
          <Calendar
            current={hoje}
            minDate={hoje}
            onDayPress={(day) => {
              setDataSelecionada(day.dateString);
              setHorarioSelecionado("");
            }}
            markedDates={{
              [dataSelecionada]: {
                selected: true,
                selectedColor: "#4d818b",
                selectedTextColor: "#ffffff",
              },
            }}
            enableSwipeMonths={true}
            theme={{
              backgroundColor: "#ffffff",
              calendarBackground: "#ffffff",
              textSectionTitleColor: "#4d818b",
              selectedDayBackgroundColor: "#4d818b",
              selectedDayTextColor: "#ffffff",
              todayTextColor: "#4d818b",
              dayTextColor: "#172f42",
              textDisabledColor: "#c5d2d5",
              monthTextColor: "#172f42",
              textMonthFontSize: 21,
              textMonthFontWeight: "bold",
              textDayFontSize: 17,
              textDayHeaderFontSize: 15,
              arrowColor: "#4d818b",
            }}
          />
        </View>

        {/* HORÁRIOS */}
        <View style={styles.secaoTitulo}>
          <Ionicons name="time-outline" size={32} color="#4d818b" />
          <Text style={styles.textoSecao}>Horários disponíveis:</Text>
        </View>

        <View style={styles.horariosContainer}>
          {(!postoSelecionado || !especialidadeSelecionada) && (
            <Text style={styles.semHorarios}>
              Selecione o posto e a especialidade para ver os horários.
            </Text>
          )}
          {postoSelecionado && especialidadeSelecionada && horarios.length === 0 && (
            <Text style={styles.semHorarios}>
              Não há horários disponíveis neste dia. Escolha outra data.
            </Text>
          )}
          {horarios.map((horario) => (
            <TouchableOpacity
              key={horario}
              style={[
                styles.horarioBotao,
                horarioSelecionado === horario && styles.horarioSelecionado,
              ]}
              onPress={() => setHorarioSelecionado(horario)}
            >
              <Text
                style={[
                  styles.horarioTexto,
                  horarioSelecionado === horario &&
                    styles.horarioTextoSelecionado,
                ]}
              >
                {horario}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* CONFIRMAR */}
        <TouchableOpacity
          style={styles.confirmarBotao}
          onPress={confirmarAgendamento}
        >
          <Ionicons name="calendar" size={28} color="#ffffff" />

          <Text style={styles.confirmarTexto}>Confirmar Agendamento</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#e6ffee"
  },

  header: {
    backgroundColor: "#cff5ff",
    paddingVertical: 25,
    alignItems: "center",
    borderBottomLeftRadius: 80,
    borderBottomRightRadius: 80
  },

  titulo: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#4d818b",
    textAlign: "center",
    marginVertical: 25
  },

  campo: {
    backgroundColor: "#ffffff",
    borderWidth: 1.5,
    borderColor: "#cce8ec",
    borderRadius: 20,
    marginHorizontal: 20,
    marginBottom: 15,
    paddingHorizontal: 18,
    flexDirection: "row",
    alignItems: "center",
    minHeight: 95
  },

  pickerContainer: {
    flex: 1,
    marginLeft: 15
  },

  label: {
    color: "#4d818b",
    fontSize: 15,
    fontWeight: "600"
  },

  picker: {
    color: "#172f42",
    marginLeft: 10,
    marginTop: 5
  },

  secaoTitulo: {
    flexDirection: "row",
    alignItems: "center",
    marginHorizontal: 25,
    marginTop: 25,
    marginBottom: 12
  },

  textoSecao: {
    fontSize: 17,
    fontWeight: "bold",
    color: "#172f42",
    marginLeft: 12,
    flex: 1
  },

  calendarioContainer: {
    backgroundColor: "#ffffff",
    marginHorizontal: 20,
    borderRadius: 20,
    padding: 10,
    borderWidth: 1.5,
    borderColor: "#cce8ec"
  },

  horariosContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "flex-start",
    marginHorizontal: 25,
    gap: 12
  },

  semHorarios: {
    fontSize: 15,
    color: "#777",
    textAlign: "center",
    width: "100%"
  },

  horarioBotao: {
    width: "30%",
    paddingVertical: 13,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: "#4d818b",
    backgroundColor: "#ffffff",
    alignItems: "center"
  },

  horarioSelecionado: {
    backgroundColor: "#4d818b"
  },

  horarioTexto: {
    fontSize: 17,
    color: "#172f42",
    fontWeight: "600"
  },

  horarioTextoSelecionado: {
    color: "#ffffff"
  },

  confirmarBotao: {
    backgroundColor: "#4d818b",
    marginHorizontal: 20,
    marginTop: 30,
    marginBottom: 25,
    paddingVertical: 18,
    borderRadius: 30,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 12
  },

  confirmarTexto: {
    color: "#ffffff",
    fontSize: 18,
    fontWeight: "bold"
  },

  img: {
    width: '60%',
    height: 70,
    marginTop: 64,
    resizeMode: 'contain'
  }
});
