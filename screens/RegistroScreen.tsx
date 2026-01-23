import { ActivityIndicator, Alert, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { auth, db } from '../firebase/config';
import { ref, set } from 'firebase/database';

export default function RegistroScreen({ navigation }: any) {
    const [correo, setCorreo] = useState("");
    const [nombre, setNombre] = useState("");
    const [edad, setEdad] = useState(18);
    const [contrasenia, setContrasenia] = useState("");
    const [mostrarPassword, setMostrarPassword] = useState(false);
    const [cargando, setCargando] = useState(false);

    const guardarUsuario = (uid: string) => {
        set(ref(db, 'usuarios/' + uid), {
            id: uid,
            correo: correo,
            nombre: nombre,
            edad: edad || 18,

        });
    };


    const registro = () => {
        //validaciones
        if (!correo || !nombre || !edad || !contrasenia) {
            Alert.alert('Error', 'Por favor completa todos los campos');
            return;
        }

        if (contrasenia.length < 6) {
            Alert.alert('Error', 'La contraseña debe tener al menos 6 caracteres');
            return;
        }

        if (edad < 13) {
            Alert.alert('Error', 'Debes tener al menos 13 años para registrarte');
            return;
        }

        if (edad > 120) {
            Alert.alert('Error', 'Por favor ingresa una edad válida');
            return;
        }

        setCargando(true);

        createUserWithEmailAndPassword(auth, correo, contrasenia)
            .then((userCredential) => {
                //creando el usuario
                const user = userCredential.user;

                //guardamos la indormacion
                guardarUsuario(user.uid);

                Alert.alert(
                    '¡Registro Exitoso!',
                    `Bienvenido ${nombre} a nuestra comunidad cinéfila`,
                    [
                        {
                            text: 'Continuar',
                            onPress: () => navigation.navigate("Login")
                        }
                    ]
                );
            })
            .catch((error) => {
                setCargando(false);
                const errorCode = error.code;
                const errorMessage = error.message;

                let titulo = "Error";
                let mensaje = "Ocurrió un error al registrarse";

                //manejandoe errores con switch
                switch (errorCode) {
                    case 'auth/email-already-in-use':
                        titulo = 'Correo ya registrado';
                        mensaje = 'Este correo electrónico ya está en uso. Intenta con otro o inicia sesión.';
                        break;
                    case 'auth/invalid-email':
                        titulo = 'Correo inválido';
                        mensaje = 'El formato del correo electrónico no es válido.';
                        break;
                    case 'auth/weak-password':
                        titulo = 'Contraseña débil';
                        mensaje = 'La contraseña debe tener al menos 6 caracteres.';
                        break;
                    case 'auth/network-request-failed':
                        titulo = 'Error de conexión';
                        mensaje = 'Verifica tu conexión a internet.';
                        break;
                    case 'auth/operation-not-allowed':
                        titulo = 'Registro no habilitado';
                        mensaje = 'El registro con correo y contraseña no está habilitado.';
                        break;
                    case 'auth/too-many-requests':
                        titulo = 'Demasiados intentos';
                        mensaje = 'Demasiados intentos de registro. Intenta más tarde.';
                        break;
                    default:
                        mensaje = errorMessage;
                        break;
                }
                Alert.alert(titulo, mensaje);
            });
    };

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

                        <Text style={styles.title}>Crear Cuenta</Text>
                        <Text style={styles.subtitle}>
                            Únete a nuestra comunidad cinéfila
                        </Text>
                    </View>

                    {/* Formulario */}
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
                                value={correo}
                                onChangeText={(texto) => setCorreo(texto)}
                                editable={!cargando}
                            />
                        </View>

                        {/*nombre*/}
                        <View style={styles.inputGroup}>
                            <Text style={styles.label}>
                                👤 Nombre Completo
                            </Text>
                            <TextInput
                                style={styles.input}
                                placeholder='Tu nombre'
                                placeholderTextColor="#888"
                                keyboardType="default"
                                value={nombre}
                                onChangeText={(texto) => setNombre(texto)}
                                editable={!cargando}
                            />
                        </View>

                        {/*edad*/}
                        <View style={styles.inputGroup}>
                            <Text style={styles.label}>
                                🎂 Edad
                            </Text>
                            <TextInput
                                style={styles.input}
                                placeholder='Tu edad'
                                placeholderTextColor="#888"
                                keyboardType="numeric"
                                maxLength={3}
                                value={edad.toString()}
                                onChangeText={(texto) => setEdad(+texto)}
                                editable={!cargando}
                            />
                        </View>

                        {/*contraseña*/}
                        <View style={styles.inputGroup}>
                            <Text style={styles.label}>
                                🔒 Contraseña
                            </Text>
                            <View style={styles.passwordContainer}>
                                <TextInput
                                    style={[styles.input, styles.passwordInput]}
                                    placeholder='Mínimo 6 caracteres'
                                    placeholderTextColor="#888"
                                    secureTextEntry={!mostrarPassword}
                                    value={contrasenia}
                                    onChangeText={(texto) => setContrasenia(texto)}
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

                        {/*registarrse*/}
                        <TouchableOpacity
                            style={[
                                styles.registerButton,
                                cargando && styles.disabledButton
                            ]}
                            onPress={() => registro()}
                            disabled={cargando}
                            activeOpacity={0.9}
                        >
                            {cargando ? (
                                <ActivityIndicator color="#FFFFFF" size="small" />
                            ) : (
                                <Text style={styles.registerButtonText}>
                                    🎥 Crear Mi Cuenta
                                </Text>
                            )}
                        </TouchableOpacity>

                        {/*enlace para login*/}
                        <TouchableOpacity
                            style={styles.loginLink}
                            onPress={() => navigation.navigate('Login')}
                            disabled={cargando}
                        >
                            <Text style={styles.loginText}>
                                ¿Ya tienes cuenta?{' '}
                                <Text style={styles.loginLinkText}>Inicia Sesión</Text>
                            </Text>
                        </TouchableOpacity>
                    </View>

                    {/*info*/}
                    <View style={styles.footer}>
                        <Text style={styles.footerText}>
                            Al registrarte aceptas nuestros{' '}
                            <Text style={styles.link}>Términos y Condiciones</Text>
                        </Text>
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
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
        paddingVertical: 30,
    },
    header: {
        alignItems: 'center',
        marginBottom: 40,
        marginTop: 20,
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
        fontSize: 16,
        color: '#CCCCCC',
        textAlign: 'center',
        maxWidth: '80%',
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
    label: {
        fontSize: 16,
        color: '#E0E0E0',
        marginBottom: 8,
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
    infoBox: {
        backgroundColor: 'rgba(229, 9, 20, 0.1)',
        borderRadius: 10,
        padding: 15,
        marginTop: 10,
        marginBottom: 25,
        borderWidth: 1,
        borderColor: 'rgba(229, 9, 20, 0.2)',
    },
    infoText: {
        color: '#FFD700',
        fontSize: 15,
        fontWeight: '600',
        marginBottom: 8,
    },
    infoItem: {
        color: '#CCCCCC',
        fontSize: 14,
        marginLeft: 10,
        marginBottom: 4,
    },
    registerButton: {
        backgroundColor: '#E50914',
        borderRadius: 12,
        paddingVertical: 18,
        alignItems: 'center',
        marginTop: 20,
        marginBottom: 25,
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
    registerButtonText: {
        color: '#FFFFFF',
        fontSize: 18,
        fontWeight: 'bold',
        letterSpacing: 0.5,
    },
    loginLink: {
        alignItems: 'center',
    },
    loginText: {
        color: '#AAAAAA',
        fontSize: 15,
    },
    loginLinkText: {
        color: '#4CAF50',
        fontWeight: 'bold',
    },
    footer: {
        alignItems: 'center',
        marginTop: 10,
        marginBottom: 38,
    },
    footerText: {
        color: '#666666',
        fontSize: 13,
        textAlign: 'center',
        lineHeight: 20,
    },
    link: {
        color: '#4CAF50',
        textDecorationLine: 'underline',
    },
})