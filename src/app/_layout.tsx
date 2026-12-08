import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";
import type { ComponentProps } from "react";
import { ConsultasProvider } from "../context/ConsultasContext";
import { UsuarioProvider } from "../context/UsuarioContext";

type IconName = ComponentProps<typeof Ionicons>["name"];

function icone(ativo: IconName, inativo: IconName) {
  return ({ color, focused }: { color: string; focused: boolean }) => (
    <Ionicons name={focused ? ativo : inativo} size={26} color={color} />
  );
}

const semAba = { href: null, tabBarStyle: { display: "none" as const } };

export default function Layout() {
  return (
    <UsuarioProvider>
      <ConsultasProvider>
      <Tabs
        backBehavior="history"
        screenOptions={{
          headerShown: false,
          tabBarHideOnKeyboard: true,
          tabBarActiveTintColor: "#4d818b",
          tabBarInactiveTintColor: "#9bbcc2",
          tabBarLabelStyle: { fontSize: 11 },
          tabBarStyle: {
            backgroundColor: "#ffffff",
            borderTopColor: "#d7eeee",
          },
        }}
      >
        {/* telas sem barra de abas */}
        <Tabs.Screen name="index" options={semAba} />
        <Tabs.Screen name="login" options={semAba} />
        <Tabs.Screen name="cadastro" options={semAba} />

        {/* abas */}
        <Tabs.Screen
          name="home"
          options={{ title: "Home", tabBarIcon: () => <Ionicons name="home" size={26} color="#4d818b" /> }}
        />
        <Tabs.Screen
          name="dicionario"
          options={{
            title: "Dicionário",
            tabBarIcon: () => <Ionicons name="book" size={26} color="#4d818b" />
          }}
        />
        <Tabs.Screen
          name="consultas"
          options={{
            title: "Consultas",
            tabBarIcon: () => <Ionicons name="calendar" size={26} color="#4d818b" />
          }}
        />
        <Tabs.Screen
          name="agendamento"
          options={{
            title: "Agendar",
            tabBarIcon: () => <Ionicons name="add-circle" size={26} color="#4d818b" />
          }}
        />
        <Tabs.Screen
          name="perfil"
          options={{
            title: "Perfil",
            tabBarIcon: () => <Ionicons name="person" size={26} color="#4d818b" />
          }}
        />
      </Tabs>
      </ConsultasProvider>
    </UsuarioProvider>
  );
}
