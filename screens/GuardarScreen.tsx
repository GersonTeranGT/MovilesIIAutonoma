import { Alert, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context';
import { auth, db } from '../firebase/config';
import { push, ref, remove, set } from 'firebase/database';

export default function GuardarScreen({navigation, route}:any) {

    const [nombre, setNombre] = useState('');
    const [userId, setUserId] = useState<string | null>(null);
    const [peliculaId, setPeliculaId] = useState<string | null>(null);
    const [modoEdicion, setModoEdicion] = useState(false);
    
    function obtenerUsuarioActual() {
        
        const user = auth.currentUser;
        
        if (user) {
            setUserId(user.uid);
            return user.uid;
        } else {
            Alert.alert('Error', 'Debes iniciar sesión');
            navigation.navigate('Login');
            return null;
        }
    }
    
    function agregarPelicula() {
        if (!nombre.trim()) {
            Alert.alert('Error', 'Escribe el nombre de la película');
            return;
        }

        const userId = obtenerUsuarioActual();
        if (!userId) return;

        const nuevaPeliculaRef = push(ref(db, 'usuarios/' + userId + '/peliculas'));
        
        set(nuevaPeliculaRef, nombre.trim())
            .then(() => {
                Alert.alert('Éxito', 'Película agregada correctamente');
                limpiarFormulario();
                navigation.goBack();
            })
            .catch((error) => {
                Alert.alert('Error', 'No se pudo agregar la película');
            });
    }
    
    function editarPelicula() {
        if (!nombre.trim()) {
            Alert.alert('Error', 'Escribe el nombre de la película');
            return;
        }

        if (!peliculaId) {
            Alert.alert('Error', 'No se encontró la película a editar');
            return;
        }

        const userId = obtenerUsuarioActual();
        if (!userId) return;

        set(ref(db, 'usuarios/' + userId + '/peliculas/' + peliculaId), nombre.trim())
            .then(() => {
                Alert.alert('Éxito', 'Película actualizada correctamente');
                limpiarFormulario();
                navigation.goBack();
            })
            .catch((error) => {
                Alert.alert('Error', 'No se pudo actualizar la película');
            });
    }
    
    function eliminarPelicula() {
        if (!peliculaId) {
            Alert.alert('Error', 'No se encontró la película a eliminar');
            return;
        }

        const userId = obtenerUsuarioActual();
        if (!userId) return;

        Alert.alert(
            "Eliminar Película",
            `¿Estás seguro de eliminar "${nombre}"?`,
            [
                { text: "Cancelar", style: "cancel" },
                { 
                    text: "Eliminar", 
                    style: "destructive",
                    onPress: () => {
                        remove(ref(db, 'usuarios/' + userId + '/peliculas/' + peliculaId))
                            .then(() => {
                                Alert.alert('Éxito', 'Película eliminada');
                                limpiarFormulario();
                                navigation.goBack();
                            })
                            .catch((error) => {
                                Alert.alert('Error', 'No se pudo eliminar la película');
                            });
                    }
                }
            ]
        );
    }

    function limpiarFormulario() {
        setNombre('');
        setPeliculaId(null);
        setModoEdicion(false);
    }

    useEffect(() => {
        //limpiamos el formualrio cada que se cargue el screen
        limpiarFormulario();
        
        //verificacion si hay parametros
        if (route.params?.peliculaId && route.params?.nombreActual) {
            setNombre(route.params.nombreActual);
            setPeliculaId(route.params.peliculaId);
            setModoEdicion(true);
        }
        
        obtenerUsuarioActual();
    }, [route.params]);

    //limpiar cuando se desmonta el componente
    useEffect(() => {
        return () => {
            limpiarFormulario();
        };
    }, []);

    const guardar = () => {
        if (modoEdicion) {
            editarPelicula();
            
        } else {
            agregarPelicula();
        }
    };

    const eliminar = () => {
        eliminarPelicula();
    };
    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.title}>
                    {modoEdicion ? '✏️ Editar Película' : '➕ Nueva Película'}
                </Text>
            </View>

            <View style={styles.form}>
                <Text style={styles.label}>Nombre de la película:</Text>
                <TextInput
                    style={styles.input}
                    placeholder="Ej: El Padrino, Titanic, etc."
                    placeholderTextColor="#888"
                    value={nombre}
                    onChangeText={setNombre}
                    autoFocus
                />

                <View style={styles.botones}>
                    <TouchableOpacity
                        style={styles.guardarBtn}
                        onPress={guardar}
                    >
                        <Text style={styles.guardarBtnText}>
                            {modoEdicion ? '💾 Guardar Cambios' : '🎬 Agregar Película'}
                        </Text>
                    </TouchableOpacity>

                    {modoEdicion && (
                        <TouchableOpacity
                            style={styles.eliminarBtn}
                            onPress={eliminar}
                        >
                            <Text style={styles.eliminarBtnText}>🗑️ Eliminar Película</Text>
                        </TouchableOpacity>
                    )}

                    <TouchableOpacity
                        style={styles.cancelarBtn}
                        onPress={() => navigation.goBack()}
                    >
                        <Text style={styles.cancelarBtnText}>↩️ Cancelar</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </SafeAreaView>
    
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#0f0c29',
    },
    header: {
        padding: 20,
        borderBottomWidth: 1,
        borderBottomColor: 'rgba(255, 255, 255, 0.1)',
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#FFFFFF',
        textAlign: 'center',
    },
    form: {
        padding: 20,
    },
    label: {
        fontSize: 16,
        color: '#FFFFFF',
        marginBottom: 10,
    },
    input: {
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.2)',
        borderRadius: 8,
        padding: 15,
        fontSize: 16,
        color: '#FFFFFF',
        marginBottom: 30,
    },
    botones: {
        gap: 10,
    },
    guardarBtn: {
        backgroundColor: '#E50914',
        padding: 15,
        borderRadius: 8,
        alignItems: 'center',
    },
    guardarBtnText: {
        color: '#FFFFFF',
        fontSize: 18,
        fontWeight: 'bold',
    },
    eliminarBtn: {
        backgroundColor: 'rgba(229, 9, 20, 0.2)',
        borderWidth: 1,
        borderColor: '#E50914',
        padding: 15,
        borderRadius: 8,
        alignItems: 'center',
    },
    eliminarBtnText: {
        color: '#E50914',
        fontSize: 16,
        fontWeight: '600',
    },
    cancelarBtn: {
        backgroundColor: 'transparent',
        padding: 15,
        borderRadius: 8,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#888',
    },
    cancelarBtnText: {
        color: '#888',
        fontSize: 16,
    },
})