import AsyncStorage from "@react-native-async-storage/async-storage";
import { createContext, ReactNode, useContext, useState } from "react";

type Usuario = { nome: string; email: string };
type Conta = Usuario & { senha: string };

type UsuarioContextType = {
  usuario: Usuario | null;
  cadastrar: (conta: Conta) => Promise<boolean>;
  entrar: (email: string, senha: string) => Promise<boolean>;
  sair: () => void;
};

const CHAVE_CONTAS = "@vitally:contas";

const UsuarioContext = createContext<UsuarioContextType>(
  {} as UsuarioContextType,
);

async function lerContas(): Promise<Conta[]> {
  try {
    const salvo = await AsyncStorage.getItem(CHAVE_CONTAS);
    return salvo ? JSON.parse(salvo) : [];
  } catch {
    return [];
  }
}

export function UsuarioProvider({ children }: { children: ReactNode }) {
  const [usuario, setUsuario] = useState<Usuario | null>(null);

  // devolve false se o e-mail já estiver cadastrado
  async function cadastrar(conta: Conta) {
    const email = conta.email.trim().toLowerCase();
    const contas = await lerContas();

    if (contas.some((c) => c.email === email)) return false;

    const nova = { nome: conta.nome.trim(), email, senha: conta.senha };
    await AsyncStorage.setItem(CHAVE_CONTAS, JSON.stringify([...contas, nova]));

    setUsuario({ nome: nova.nome, email: nova.email });
    return true;
  }

  // devolve false se e-mail ou senha estiverem errados
  async function entrar(email: string, senha: string) {
    const emailLimpo = email.trim().toLowerCase();
    const contas = await lerContas();

    const conta = contas.find(
      (c) => c.email === emailLimpo && c.senha === senha,
    );
    if (!conta) return false;

    setUsuario({ nome: conta.nome, email: conta.email });
    return true;
  }

  function sair() {
    setUsuario(null);
  }

  return (
    <UsuarioContext.Provider value={{ usuario, cadastrar, entrar, sair }}>
      {children}
    </UsuarioContext.Provider>
  );
}

export function useUsuario() {
  return useContext(UsuarioContext);
}
