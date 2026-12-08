
import { useState, useCallback } from 'react';
import { Alert, KeyboardAvoidingView, Platform, ScrollView, View, Image, Text, StyleSheet } from 'react-native';
import { Input } from "../components/Input";
import { Button } from "../components/Button";
import { Link, router, useFocusEffect } from 'expo-router';
import { useUsuario } from "../context/UsuarioContext";

export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const { entrar } = useUsuario();

    useFocusEffect(
        useCallback(() => {
            setEmail('');
            setPassword('');
        }, [])
    );

    async function handleLogin() {
        if (!email.trim() || !password.trim()) {
            Alert.alert('Entrar', 'Preencha e-mail e senha para entrar');
            return;
        }

        const ok = await entrar(email, password);

        if (!ok) {
            Alert.alert('Entrar', 'E-mail ou senha incorretos');
            return;
        }

        router.replace("/home");
    }

    return (
        <KeyboardAvoidingView
            style={{ flex: 1 }}
            behavior={Platform.select({ ios: "padding", android: "height" })}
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

                        <Button
                            label="Entrar"
                            onPress={handleLogin}
                        />
                    </View>

                    <Text style={styles.footerText}>
                        Não possui uma conta?{' '}
                        <Link href={'/cadastro'} style={styles.footerLink}>
                            Cadastre-se aqui.
                        </Link>
                    </Text>
                </View>
            </ScrollView>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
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
