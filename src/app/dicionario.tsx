import { useState } from "react";
import { View, Text, TextInput, StyleSheet, TouchableOpacity, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

export default function Dicionario() {

  const [pesquisa, setPesquisa] = useState('');
  const [medicamentoSelecionado, setMedicamentoSelecionado] = useState<any>(null);

  const medicamentos = [
    {
      nome: 'Paracetamol',
      tipo: 'Analgésico e antitérmico',
      indicacao: 'Utilizado para aliviar dores e reduzir a febre.',
      cuidados: 'Respeite a dose indicada por um profissional de saúde.'
    },
    {
      nome: 'Dipirona',
      tipo: 'Analgésico e antitérmico',
      indicacao: 'Utilizada para aliviar dores e reduzir a febre.',
      cuidados: 'Pode causar reações alérgicas. Consulte um profissional.'
    },
    {
      nome: 'Ibuprofeno',
      tipo: 'Anti-inflamatório',
      indicacao: 'Utilizado para aliviar dores, inflamações e febre.',
      cuidados: 'Pode causar efeitos no estômago. Procure orientação profissional.'
    },
    {
      nome: 'Amoxicilina',
      tipo: 'Antibiótico',
      indicacao: 'Antibiótico utilizado no tratamento de algumas infecções bacterianas.',
      cuidados: 'Utilize somente com prescrição e siga o tratamento indicado.'
    },
    {
      nome: 'Loratadina',
      tipo: 'Antialérgico',
      indicacao: 'Utilizada para aliviar sintomas de alergias.',
      cuidados: 'Consulte a bula e siga a orientação profissional.'
    }
  ];

  const medicamentosFiltrados = medicamentos.filter((item) =>
    item.nome.toLowerCase().includes(pesquisa.toLowerCase())
  );

  return (
    <SafeAreaView style={styles.safeArea} edges={["top"]}>

      <ScrollView style={styles.container} keyboardShouldPersistTaps="handled">

        <View style={styles.header}>

          <TouchableOpacity onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={28} color="#4d818b" />
          </TouchableOpacity>

          <Ionicons name="medical-outline" size={28} color="#4d818b" />

        </View>

        <Text style={styles.nomePagina}>
          Dicionário de medicamentos
        </Text>

        <Text style={styles.subtitulo}>
          Pesquise e encontre informações sobre medicamentos.
        </Text>

        <View style={styles.pesquisaContainer}>

          <Ionicons name="search" size={22} color="#4d818b" />

          <TextInput
            style={styles.input}
            placeholder="Pesquisar medicamento..."
            placeholderTextColor="#999"
            value={pesquisa}
            onChangeText={(texto) => {
              setPesquisa(texto);
              setMedicamentoSelecionado(null);
            }}
          />

        </View>

        {medicamentoSelecionado ? (

          <View style={styles.detalhes}>

            <TouchableOpacity
              onPress={() => setMedicamentoSelecionado(null)}
              style={styles.voltar}
            >
              <Ionicons name="arrow-back" size={20} color="#4d818b" />
              <Text style={styles.textoVoltar}>Voltar à lista</Text>
            </TouchableOpacity>

            <Ionicons name="medkit-outline" size={45} color="#4d818b" />

            <Text style={styles.nomeMedicamento}>
              {medicamentoSelecionado.nome}
            </Text>

            <Text style={styles.tipo}>
              {medicamentoSelecionado.tipo}
            </Text>

            <Text style={styles.tituloInfo}>Indicação</Text>
            <Text style={styles.textoInfo}>
              {medicamentoSelecionado.indicacao}
            </Text>

            <Text style={styles.tituloInfo}>Cuidados</Text>
            <Text style={styles.textoInfo}>
              {medicamentoSelecionado.cuidados}
            </Text>

          </View>

        ) : (

          <View>

            <Text style={styles.tituloLista}>
              Medicamentos disponíveis
            </Text>

            {medicamentosFiltrados.map((item) => (

              <TouchableOpacity
                key={item.nome}
                style={styles.card}
                onPress={() => setMedicamentoSelecionado(item)}
              >

                <Ionicons
                  name="medkit-outline"
                  size={30}
                  color="#4d818b"
                />

                <View style={styles.cardTexto}>
                  <Text style={styles.cardTitulo}>
                    {item.nome}
                  </Text>

                  <Text style={styles.cardDescricao}>
                    {item.tipo}
                  </Text>
                </View>

                <Ionicons
                  name="chevron-forward"
                  size={22}
                  color="#4d818b"
                />

              </TouchableOpacity>

            ))}

            {medicamentosFiltrados.length === 0 && (

              <Text style={styles.mensagem}>
                Nenhum medicamento encontrado.
              </Text>

            )}

          </View>

        )}

        <Text style={styles.aviso}>
          As informações são apenas educativas e não substituem
          a orientação de um médico ou farmacêutico.
          Não utilize medicamentos sem orientação adequada.
        </Text>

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
    marginBottom: 30
  },

  nomePagina: {
    fontSize: 23,
    fontWeight: 'bold',
    color: '#4d818b'
  },

  subtitulo: {
    fontSize: 14,
    color: '#666',
    marginTop: 8,
    marginBottom: 20
  },

  pesquisaContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingHorizontal: 15,
    borderWidth: 1,
    borderColor: '#74A8B3',
    marginBottom: 25
  },

  input: {
    flex: 1,
    padding: 14,
    fontSize: 15,
    color: '#333'
  },

  tituloLista: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#4d818b',
    marginBottom: 15
  },

  card: {
    backgroundColor: '#fff',
    padding: 18,
    borderRadius: 12,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#cff5ff'
  },

  cardTexto: {
    flex: 1,
    marginLeft: 15
  },

  cardTitulo: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#4d818b'
  },

  cardDescricao: {
    fontSize: 13,
    color: '#777',
    marginTop: 4
  },

  detalhes: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 15,
    alignItems: 'flex-start'
  },

  voltar: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 25
  },

  textoVoltar: {
    color: '#4d818b',
    marginLeft: 5
  },

  nomeMedicamento: {
    fontSize: 23,
    fontWeight: 'bold',
    color: '#4d818b',
    marginTop: 15
  },

  tipo: {
    color: '#777',
    marginTop: 5,
    marginBottom: 20
  },

  tituloInfo: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#4d818b',
    marginTop: 15,
    marginBottom: 8
  },

  textoInfo: {
    fontSize: 14,
    color: '#555',
    lineHeight: 22
  },

  mensagem: {
    color: '#777',
    textAlign: 'center',
    marginTop: 20
  },

  aviso: {
    fontSize: 12,
    color: '#777',
    textAlign: 'center',
    marginTop: 30,
    marginBottom: 20,
    lineHeight: 18
  }

});
