
import { useCallback, useState } from "react";
import { View, Alert, StyleSheet, Image, KeyboardAvoidingView, Platform, ScrollView, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Link, router, useFocusEffect } from "expo-router";
import { Button } from "../components/Button";
import { Input } from "../components/Input";
import { useUsuario } from "../context/UsuarioContext";

export default function Cadastro() {
    const [nome, setNome] = useState('');
    const [password, setPassword] = useState('');
    const [email, setEmail] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const { cadastrar } = useUsuario();

    // Limpa todos os campos quando a tela recebe foco
    useFocusEffect(
        useCallback(() => {
            setNome('');
            setEmail('');
            setPassword('');
            setConfirmPassword('');
        }, [])
    );

    async function handleSubmit() {
        if (!nome.trim() || !email.trim() || !password.trim() || !confirmPassword.trim()) {
            Alert.alert('Cadastrar', 'Por favor, preencha todos os campos!');
            return;
        }

        if (password !== confirmPassword) {
            Alert.alert('Cadastrar', 'As senhas não coincidem!');
            return;
        }

        const ok = await cadastrar({ nome, email, senha: password });

        if (!ok) {
            Alert.alert('Cadastrar', 'Este e-mail já está cadastrado!');
            return;
        }

        Alert.alert('Cadastrar', 'Cadastro realizado com sucesso!');
        router.replace("/home");
    }

    return (
        <SafeAreaView style={styles.safeArea}>
            <KeyboardAvoidingView
                style={styles.keyboard}
                behavior={Platform.select({ ios: 'padding', android: 'height' })}
            >
                <ScrollView
                    contentContainerStyle={{ flexGrow: 1 }}
                    keyboardShouldPersistTaps="handled"
                    showsVerticalScrollIndicator={false}
                >
                    <View style={styles.container}>
                        <Image
                            source={require('../assets/img/download.png')}
                            style={styles.img}
                        />

                        <View style={styles.form}>
                            <Input
                                placeholder="Nome"
                                value={nome}
                                onChangeText={setNome}
                            />

                            <Input
                                placeholder="Email"
                                keyboardType="email-address"
                                value={email}
                                onChangeText={setEmail}
                            />

                            <Input
                                placeholder="Senha"
                                secureTextEntry
                                value={password}
                                onChangeText={setPassword}
                            />

                            <Input
                                placeholder="Confirmar Senha"
                                secureTextEntry
                                value={confirmPassword}
                                onChangeText={setConfirmPassword}
                            />

                            <Button
                                label="Cadastrar"
                                onPress={handleSubmit}
                            />

                            <Text style={styles.footerText}>
                                Não possui uma conta?{' '}
                                <Link href={'/login'} style={styles.footerLink}>
                                    Entre aqui.
                                </Link>
                            </Text>
                        </View>
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: {
        flex: 1
    },
    keyboard: {
        flex: 1
    },
    container: {
        flex: 1,
        padding: 32,
        backgroundColor: '#ddf7fd'
    },
    img: {
        width: '100%',
        height: 330,
        marginTop: 64,
        resizeMode: 'contain'
    },
    form: {
        gap: 16,
        alignItems: 'center'
    },
    footerText: {
        textAlign: 'center',
        marginTop: 16,
        color: '#9a9a9a'
    },
    footerLink: {
        color: '#72a9e3'
    }
});
