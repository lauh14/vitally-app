import AsyncStorage from "@react-native-async-storage/async-storage";
import { createContext, ReactNode, useContext, useEffect,useState } from "react";
import { useUsuario } from "./UsuarioContext";

export type Consulta = {
  id: string;
  especialidade: string;
  posto: string;
  data: string;
  horario: string;
};

type NovaConsulta = Omit<Consulta, "id">;

type ConsultasContextType = {
  consultas: Consulta[];
  carregando: boolean;
  agendar: (nova: NovaConsulta) => Promise<boolean>;
  cancelar: (id: string) => Promise<void>;
};

const ConsultasContext = createContext<ConsultasContextType>(
  {} as ConsultasContextType,
);

export function formatarData(iso: string) {
  const [ano, mes, dia] = iso.split("-");
  return `${dia}/${mes}/${ano}`;
}

function ordenar(lista: Consulta[]) {
  return [...lista].sort((a, b) =>
    `${a.data} ${a.horario}`.localeCompare(`${b.data} ${b.horario}`),
  );
}

export function ConsultasProvider({ children }: { children: ReactNode }) {
  const { usuario } = useUsuario();
  const [consultas, setConsultas] = useState<Consulta[]>([]);
  const [carregando, setCarregando] = useState(true);

  const chave = `@vitally:consultas:${usuario?.email ?? "visitante"}`;

  useEffect(() => {
    let ativo = true;
    setCarregando(true);
    setConsultas([]);

    AsyncStorage.getItem(chave)
      .then((salvo) => {
        if (ativo) setConsultas(salvo ? JSON.parse(salvo) : []);
      })
      .catch(() => {})
      .finally(() => {
        if (ativo) setCarregando(false);
      });

    return () => {
      ativo = false;
    };
  }, [chave]);

  async function salvar(lista: Consulta[]) {
    setConsultas(lista);
    await AsyncStorage.setItem(chave, JSON.stringify(lista));
  }

  async function agendar(nova: NovaConsulta) {
    const conflito = consultas.some(
      (c) => c.data === nova.data && c.horario === nova.horario,
    );
    if (conflito) return false;

    const consulta: Consulta = { id: Date.now().toString(), ...nova };
    await salvar(ordenar([...consultas, consulta]));
    return true;
  }

  async function cancelar(id: string) {
    await salvar(consultas.filter((c) => c.id !== id));
  }

  return (
    <ConsultasContext.Provider
      value={{ consultas, carregando, agendar, cancelar }}
    >
      {children}
    </ConsultasContext.Provider>
  );
}

export function useConsultas() {
  return useContext(ConsultasContext);
}
