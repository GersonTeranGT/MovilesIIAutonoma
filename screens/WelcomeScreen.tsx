import { ImageBackground, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'

export default function WelcomeScreen({ navigation }: any) {
    return (
        <ImageBackground

            // Alternativa con imagen de internet:
            source={{ uri: 'https://images.unsplash.com/photo-1518676590629-3dcbd9c5a5c9?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' }}
            style={styles.background}
            resizeMode="cover"
        >
            <SafeAreaView style={styles.container}>
                <View style={styles.overlay} />

                <View style={styles.content}>
                    {/* Logo o título principal */}
                    <View style={styles.header}>
                        <Text style={styles.title}>🎬 MovieTasks</Text>
                        <Text style={styles.subtitle}>Tu lista personal de películas</Text>
                    </View>

                    {/* Botones */}
                    <View style={styles.buttonContainer}>
                        <TouchableOpacity
                            style={[styles.button, styles.loginButton]}
                            onPress={() => navigation.navigate("Login")}
                            activeOpacity={0.8}
                        >
                            <Text style={styles.buttonText}>Iniciar Sesión</Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={[styles.button, styles.registerButton]}
                            onPress={() => navigation.navigate("Registro")}
                            activeOpacity={0.8}
                        >
                            <Text style={[styles.buttonText, styles.registerText]}>Crear Cuenta</Text>
                        </TouchableOpacity>
                    </View>

                    {/* Texto decorativo */}
                    <Text style={styles.footerText}>
                        Organiza, descubre y disfruta del cine
                    </Text>
                </View>
            </SafeAreaView>
        </ImageBackground>
    )
}

const styles = StyleSheet.create({
    background: {
        flex: 1,
        width: '100%',
    },
    container: {
        flex: 1,
    },
    overlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(0, 0, 0, 0.6)',
    },
    content: {
        flex: 1,
        justifyContent: 'space-between',
        paddingHorizontal: 30,
        paddingVertical: 50,
    },
    header: {
        alignItems: 'center',
        marginTop: 40,
    },
    title: {
        fontSize: 42,
        fontWeight: 'bold',
        color: '#FFFFFF',
        textShadowColor: 'rgba(0, 0, 0, 0.75)',
        textShadowOffset: { width: 2, height: 2 },
        textShadowRadius: 5,
        marginBottom: 10,
    },
    subtitle: {
        fontSize: 18,
        color: '#E0E0E0',
        textAlign: 'center',
        fontStyle: 'italic',
    },
    buttonContainer: {
        marginBottom: 60,
    },
    button: {
        paddingVertical: 16,
        paddingHorizontal: 30,
        borderRadius: 25,
        marginVertical: 10,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 4,
        },
        shadowOpacity: 0.3,
        shadowRadius: 5,
        elevation: 8,
    },
    loginButton: {
        backgroundColor: '#E50914', // Rojo Netflix style
    },
    registerButton: {
        backgroundColor: 'transparent',
        borderWidth: 2,
        borderColor: '#FFFFFF',
    },
    buttonText: {
        fontSize: 18,
        fontWeight: '600',
        color: '#FFFFFF',
        letterSpacing: 1,
    },
    registerText: {
        color: '#FFFFFF',
    },
    footerText: {
        color: '#B0B0B0',
        textAlign: 'center',
        fontSize: 14,
        fontStyle: 'italic',
        marginBottom: 20,
    },
})