import { ActivityIndicator, Alert, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context';
import { onAuthStateChanged, sendPasswordResetEmail, signInWithEmailAndPassword } from 'firebase/auth';
import { auth, db } from '../firebase/config';

export default function LoginScreen({ navigation }: any) {

    const [correo, setCorreo] = useState("");
    const [contrasenia, setContrasenia] = useState("");
    const [mostrarPassword, setMostrarPassword] = useState(false);
    const [cargando, setCargando] = useState(false);

    function login() {
        //validaciones basicas
        if (!correo || !contrasenia) {
            Alert.alert('Error', 'Por favor ingresa tu correo y contraseña');
            return;
        }
        setCargando(true);

        signInWithEmailAndPassword(auth, correo, contrasenia)
            .then((userCredential) => {
                setCargando(false);
                const user = userCredential.user;
                navigation.navigate("Tab");
                Alert.alert("Login exitoso", "¡Bienvenido! :)");
            })
            .catch((error) => {
                setCargando(false);
                const errorCode = error.code;
                const errorMessage = error.message;

                let titulo = "Error";
                let mensaje = "Revisar credenciales";

                //usando switch para manejar diferentes errores
                switch (errorCode) {
                    case "auth/invalid-credential":
                    case "auth/wrong-password":
                    case "auth/user-not-found":
                        titulo = "Credenciales inválidas";
                        mensaje = "Correo o contraseña incorrectos. Por favor, verifica tus datos.";
                        break;

                    case "auth/invalid-email":
                        titulo = "Correo inválido";
                        mensaje = "El formato del correo electrónico no es válido. Por favor, revisa que sea correcto.";
                        break;

                    case "auth/missing-password":
                        titulo = "Contraseña requerida";
                        mensaje = "Por favor, ingresa tu contraseña.";
                        break;

                    case "auth/too-many-requests":
                        titulo = "Demasiados intentos";
                        mensaje = "Tu cuenta ha sido temporalmente bloqueada debido a múltiples intentos fallidos. Intenta más tarde.";
                        break;

                    case "auth/user-disabled":
                        titulo = "Cuenta deshabilitada";
                        mensaje = "Tu cuenta ha sido deshabilitada. Contacta al soporte técnico.";
                        break;

                    case "auth/network-request-failed":
                        titulo = "Error de conexión";
                        mensaje = "No se pudo conectar al servidor. Verifica tu conexión a internet.";
                        break;

                    case "auth/operation-not-allowed":
                        titulo = "Operación no permitida";
                        mensaje = "El inicio de sesión con correo y contraseña no está habilitado.";
                        break;

                    default:
                        titulo = "Error de autenticación";
                        mensaje = `Error: ${errorMessage}`;
                        break;
                }
                Alert.alert(titulo, mensaje);
            });
    }

    function restablecer() {
        if (!correo) {
            Alert.alert(
                "Correo requerido",
                "Por favor ingresa tu correo primero para restablecer la contraseña"
            );
            return;
        }

        Alert.alert(
            "Restablecer Contraseña",
            `Se enviará un enlace de recuperación a:\n\n${correo}`,
            [
                {
                    text: 'Cancelar',
                    style: 'cancel'
                },
                {
                    text: 'Enviar',
                    onPress: () => {
                        sendPasswordResetEmail(auth, correo)
                            .then(() => {
                                Alert.alert("Éxito", "Correo de restauración enviado");
                            })
                            .catch((error) => {
                                const errorCode = error.code;
                                const errorMessage = error.message;
                                Alert.alert("Error", "No se pudo enviar el correo");
                            });

                    }
                }
            ]
        );
    }
    return (
        <SafeAreaView style={styles.container}>
            <KeyboardAvoidingView
                behavior={Platform.OS === "ios" ? "padding" : "height"}
                style={styles.keyboardView}
            >
                <ScrollView
                    contentContainerStyle={styles.scrollContent}
                    showsVerticalScrollIndicator={false}
                >

                    {/*titulo*/}
                    <View style={styles.header}>
                        <Text style={styles.title}>Iniciar Sesión</Text>
                        <Text style={styles.subtitle}>
                            Accede a tu cuenta para continuar tu experiencia cinematográfica
                        </Text>
                    </View>

                    {/*formulario*/}
                    <View style={styles.formContainer}>

                        {/*correo*/}
                        <View style={styles.inputGroup}>
                            <Text style={styles.label}>
                                📧 Correo Electrónico
                            </Text>
                            <TextInput
                                style={styles.input}
                                placeholder='ejemplo@email.com'
                                placeholderTextColor="#888"
                                keyboardType="email-address"
                                autoCapitalize="none"
                                autoComplete="email"
                                value={correo}
                                onChangeText={setCorreo}
                                editable={!cargando}
                            />
                        </View>

                        {/*contraseña*/}
                        <View style={styles.inputGroup}>
                            <View style={styles.passwordHeader}>
                                <Text style={styles.label}>
                                    🔒 Contraseña
                                </Text>
                            </View>

                            <View style={styles.passwordContainer}>
                                <TextInput
                                    style={[styles.input, styles.passwordInput]}
                                    placeholder='Ingresa tu contraseña'
                                    placeholderTextColor="#888"
                                    secureTextEntry={!mostrarPassword}
                                    value={contrasenia}
                                    onChangeText={setContrasenia}
                                    editable={!cargando}
                                />
                                <TouchableOpacity
                                    style={styles.eyeButton}
                                    onPress={() => setMostrarPassword(!mostrarPassword)}
                                    disabled={cargando}
                                >
                                    <Text style={styles.eyeIcon}>
                                        {mostrarPassword ? '👁️' : '👁️‍🗨️'}
                                    </Text>
                                </TouchableOpacity>
                            </View>
                        </View>

                        {/*link para recuperar contraseña */}
                        <TouchableOpacity
                            style={styles.forgotPasswordContainer}
                            onPress={restablecer}
                            disabled={cargando}
                        >
                            <Text style={styles.forgotPassword}>
                                ¿Olvidaste tu contraseña?. Ingresa aquí.
                            </Text>
                        </TouchableOpacity>

                        {/*boton de login*/}
                        <TouchableOpacity
                            style={[
                                styles.loginButton,
                                cargando && styles.disabledButton
                            ]}
                            onPress={() => login()}
                            disabled={cargando}
                            activeOpacity={0.9}
                        >
                            {cargando ? (
                                <View style={styles.buttonContent}>
                                    <ActivityIndicator color="#FFFFFF" size="small" />
                                    <Text style={[styles.loginButtonText, styles.loadingText]}>
                                        Verificando...
                                    </Text>
                                </View>
                            ) : (
                                <Text style={styles.loginButtonText}>
                                    🎬 Iniciar Sesión
                                </Text>
                            )}
                        </TouchableOpacity>

                        {/*separador*/}
                        <View style={styles.separator}>
                            <View style={styles.separatorLine} />
                            <Text style={styles.separatorText}>¿Primera vez aquí?</Text>
                            <View style={styles.separatorLine} />
                        </View>

                        {/*boton para registrarse*/}
                        <TouchableOpacity
                            style={styles.registerButton}
                            onPress={() => navigation.navigate('Registro')}
                            disabled={cargando}
                        >
                            <Text style={styles.registerButtonText}>
                                Crear Nueva Cuenta
                            </Text>
                        </TouchableOpacity>
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#0f0c29',
    },
    keyboardView: {
        flex: 1,
    },
    scrollContent: {
        flexGrow: 1,
        paddingHorizontal: 25,
        paddingVertical: 20,
    },
    header: {
        alignItems: 'center',
        marginBottom: 40,
        marginTop: 10,
    },
    icon: {
        fontSize: 60,
        marginBottom: 15,
    },
    title: {
        fontSize: 32,
        fontWeight: 'bold',
        color: '#FFFFFF',
        marginBottom: 8,
        textAlign: 'center',
    },
    subtitle: {
        fontSize: 15,
        color: '#CCCCCC',
        textAlign: 'center',
        maxWidth: '90%',
        lineHeight: 22,
    },
    formContainer: {
        backgroundColor: 'rgba(255, 255, 255, 0.05)',
        borderRadius: 20,
        padding: 25,
        marginBottom: 30,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.1)',
    },
    inputGroup: {
        marginBottom: 25,
    },
    passwordHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 8,
    },
    label: {
        fontSize: 16,
        color: '#E0E0E0',
        fontWeight: '500',
    },
    input: {
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.2)',
        borderRadius: 12,
        paddingHorizontal: 18,
        paddingVertical: 16,
        fontSize: 16,
        color: '#FFFFFF',
    },
    passwordContainer: {
        position: 'relative',
    },
    passwordInput: {
        paddingRight: 50,
    },
    eyeButton: {
        position: 'absolute',
        right: 15,
        top: 0,
        bottom: 0,
        justifyContent: 'center',
    },
    eyeIcon: {
        fontSize: 22,
        color: '#888',
    },
    forgotPasswordContainer: {
        alignSelf: 'center',
        marginBottom: 30,
    },
    forgotPassword: {
        fontSize: 15,
        color: '#4CAF50',
        textDecorationLine: 'underline',
        fontWeight: '500',
        textAlign: 'center'
    },
    loginButton: {
        backgroundColor: '#E50914',
        borderRadius: 12,
        paddingVertical: 18,
        alignItems: 'center',
        marginBottom: 20,
        shadowColor: '#E50914',
        shadowOffset: {
            width: 0,
            height: 4,
        },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 8,
    },
    disabledButton: {
        backgroundColor: '#7a0c11',
        opacity: 0.8,
    },
    buttonContent: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
    },
    loginButtonText: {
        color: '#FFFFFF',
        fontSize: 18,
        fontWeight: 'bold',
        letterSpacing: 0.5,
    },
    loadingText: {
        marginLeft: 10,
        fontSize: 16,
    },
    separator: {
        flexDirection: 'row',
        alignItems: 'center',
        marginVertical: 20,
    },
    separatorLine: {
        flex: 1,
        height: 1,
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
    },
    separatorText: {
        color: '#888888',
        marginHorizontal: 15,
        fontSize: 14,
    },
    registerButton: {
        backgroundColor: 'transparent',
        borderWidth: 2,
        borderColor: '#4CAF50',
        borderRadius: 12,
        paddingVertical: 16,
        alignItems: 'center',
        marginBottom: 25,
    },
    registerButtonText: {
        color: '#4CAF50',
        fontSize: 16,
        fontWeight: '600',
        letterSpacing: 0.5,
    },
    testInfo: {
        backgroundColor: 'rgba(255, 215, 0, 0.1)',
        borderRadius: 10,
        padding: 15,
        borderWidth: 1,
        borderColor: 'rgba(255, 215, 0, 0.2)',
    },
    testTitle: {
        color: '#FFD700',
        fontSize: 14,
        fontWeight: 'bold',
        marginBottom: 8,
    },
    testText: {
        color: '#CCCCCC',
        fontSize: 13,
        marginLeft: 5,
        marginBottom: 2,
    },
    featuresContainer: {
        marginBottom: 30,
    },
    featuresTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#FFD700',
        marginBottom: 20,
        textAlign: 'center',
    },
    featuresGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        gap: 15,
    },
    featureCard: {
        width: '48%',
        backgroundColor: 'rgba(255, 255, 255, 0.05)',
        borderRadius: 12,
        padding: 15,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.1)',
    },
    featureIcon: {
        fontSize: 28,
        marginBottom: 8,
    },
    featureText: {
        color: '#CCCCCC',
        fontSize: 14,
        fontWeight: '500',
    },
})