 import { View, Image, StyleSheet, KeyboardAvoidingView, Platform, ScrollView, Text, Alert} from 'react-native';
 import { Button } from '../components/Button';
import { Link, router } from 'expo-router';
import { useState } from 'react';
 
 export default function Index() {
    return(
        <KeyboardAvoidingView style={{flex: 1}} behavior={Platform.select({ios: "padding", android: "height"})}>
            <ScrollView contentContainerStyle={{flexGrow: 1}} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
                <View style = {styles.container}>
                    <Image source={require('../assets/img/download.png')} style={styles.img}/>

                    <Button label="Cadastrar-se" onPress={() => router.push('/cadastro')}></Button>
                    <Text style={styles.footerText}>Já possui uma conta? <Link href={"/login"} style={styles.footerLink}>Entrar</Link></Text>
                </View>
            </ScrollView>
        </KeyboardAvoidingView>
    )
 }

 const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#ddf7fd'
    },
    img: {
        width: '80%',
        height: 330,
        marginTop: 64,
        resizeMode: 'contain'
    },
    text : {
        fontSize: 20,
        marginTop: 30,
        fontFamily: 'Comic',
        color: '#1d187a',
    }, 
    footerText: {
        textAlign: 'center',
        marginTop: 16,
        fontFamily: 'Comic',
        color: '#9a9a9a'
    },
    footerLink: {
        color: '#72a9e3',
        fontFamily: 'Comic'
    }
 })
