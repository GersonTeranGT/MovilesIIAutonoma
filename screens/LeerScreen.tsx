import { ActivityIndicator, Alert, FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context';
import { auth, db } from '../firebase/config';
import { onValue, ref, remove } from 'firebase/database';
import { onAuthStateChanged } from 'firebase/auth';

export default function LeerScreen({ navigation }: any) {

    const [peliculas, setPeliculas] = useState<any[]>([]);
    const [userId, setUserId] = useState<string | null>(null);
    const [informacion, setInformacion] = useState({nombre:""})

    useEffect(() => {
        leerUsuario()
    }, [])

    function leerUsuario() {
        onAuthStateChanged(auth, (user) => {
            if (user) {
                // User is signed in, see docs for a list of available properties
                // https://firebase.google.com/docs/reference/js/auth.user
                const uid = user.uid;
                leerUsuarioLogueado(uid)
                // ...
            } else {
                // User is signed out
                // ...
            }
        });
    }

    function leerUsuarioLogueado(uid: String) {
        const starCountRef = ref(db, 'usuarios/' + uid);
        onValue(starCountRef, (snapshot) => {
            const data = snapshot.val();
            setInformacion(data)
        });
    }

    function leerPeliculas() {
        const user = auth.currentUser;

        if (!user) {
            Alert.alert('Error', 'Debes iniciar sesión');
            navigation.navigate('Login');
            return;
        }

        const userId = user.uid;
        setUserId(userId);

        const peliculasRef = ref(db, 'usuarios/' + userId + '/peliculas');
        onValue(peliculasRef, (snapshot) => {
            const data = snapshot.val();
            if (data) {
                //convertimos el objeto en array
                const peliculasArray = Object.keys(data).map(key => ({
                    id: key,
                    nombre: data[key]
                }));
                setPeliculas(peliculasArray);
            } else {
                setPeliculas([]);
            }
        });
    }

    function eliminarPelicula(peliculaId: string, nombrePelicula: string) {
        if (!userId) {
            Alert.alert('Error', 'Usuario no identificado');
            return;
        }

        Alert.alert(
            "Eliminar Película",
            `¿Estás seguro de eliminar "${nombrePelicula}"?`,
            [
                { text: "Cancelar", style: "cancel" },
                {
                    text: "Eliminar",
                    style: "destructive",
                    onPress: () => {
                        const peliculaRef = ref(db, 'usuarios/' + userId + '/peliculas/' + peliculaId);
                        remove(peliculaRef)
                            .then(() => {
                                Alert.alert('Éxito', 'Película eliminada');
                            })
                            .catch((error) => {
                                Alert.alert('Error', 'No se pudo eliminar la película');
                            });
                    }
                }
            ]
        );
    }

    useEffect(() => {
        leerPeliculas();
    }, []);

    const renderPelicula = ({ item }: any) => (
        <View style={styles.peliculaCard}>
            <Text style={styles.peliculaNombre}>{item.nombre}</Text>
            <View style={styles.acciones}>
                <TouchableOpacity
                    style={styles.editarBtn}
                    onPress={() => navigation.navigate('Guardar', {
                        peliculaId: item.id,
                        nombreActual: item.nombre
                    })}
                >
                    <Text style={styles.btnText}>Editar</Text>
                </TouchableOpacity>
                <TouchableOpacity
                    style={styles.eliminarBtn}
                    onPress={() => {
                        eliminarPelicula(item.id, item.nombre);
                    }}
                >
                    <Text style={styles.btnText}>Eliminar</Text>
                </TouchableOpacity>
            </View>
        </View>
    );

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.title}>Bienvenido</Text>
                <Text style={styles.title}>{informacion.nombre}</Text>
            </View>

            {peliculas.length === 0 ? (
                <View style={styles.vacioContainer}>
                    <Text style={styles.vacioIcon}>📽️</Text>
                    <Text style={styles.vacioTitulo}>¡Lista vacía!</Text>
                    <Text style={styles.vacioTexto}>
                        No tienes películas en tu lista
                    </Text>
                    <TouchableOpacity
                        style={styles.crearBtn}
                        onPress={() => navigation.navigate('Guardar')}
                    >
                        <Text style={styles.crearBtnText}>Agregar primera película</Text>
                    </TouchableOpacity>
                </View>
            ) : (
                <>
                    <FlatList
                        data={peliculas}
                        renderItem={renderPelicula}
                        keyExtractor={(item) => item.id}
                        contentContainerStyle={styles.lista}
                    />

                    <TouchableOpacity
                        style={styles.agregarBtn}
                        onPress={() => navigation.navigate('Guardar')}
                    >
                        <Text style={styles.agregarBtnText}>Agregar otra película</Text>
                    </TouchableOpacity>
                </>
            )}
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#0f0c29',
    },
    header: {
        padding: 25,
        alignItems: 'center',
        borderBottomWidth: 1,
        borderBottomColor: 'rgba(255, 255, 255, 0.1)',
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#FFFFFF',
        textAlign:'center'
    },
    vacioContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    vacioIcon: {
        fontSize: 60,
        marginBottom: 20,
    },
    vacioTitulo: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#FFFFFF',
        marginBottom: 10,
    },
    vacioTexto: {
        fontSize: 16,
        color: '#CCCCCC',
        textAlign: 'center',
        marginBottom: 30,
    },
    crearBtn: {
        backgroundColor: '#E50914',
        paddingHorizontal: 30,
        paddingVertical: 15,
        borderRadius: 10,
    },
    crearBtnText: {
        color: '#FFFFFF',
        fontSize: 18,
        fontWeight: 'bold',
    },
    lista: {
        padding: 20,
        paddingBottom: 80,
    },
    peliculaCard: {
        backgroundColor: 'rgba(255, 255, 255, 0.05)',
        borderRadius: 10,
        padding: 15,
        marginBottom: 10,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    peliculaNombre: {
        fontSize: 15,
        color: '#FFFFFF',
        flex: 1,
    },
    acciones: {
        flexDirection: 'row',
        gap: 10,
    },
    editarBtn: {
        backgroundColor: '#4CAF50',
        paddingHorizontal: 15,
        paddingVertical: 8,
        borderRadius: 5,
    },
    eliminarBtn: {
        backgroundColor: '#E50914',
        paddingHorizontal: 15,
        paddingVertical: 8,
        borderRadius: 5,
    },
    btnText: {
        color: '#FFFFFF',
        fontWeight: '600',
    },
    agregarBtn: {
        position: 'absolute',
        bottom: 20,
        left: 20,
        right: 20,
        backgroundColor: '#E50914',
        padding: 15,
        borderRadius: 10,
        alignItems: 'center',
    },
    agregarBtnText: {
        color: '#FFFFFF',
        fontSize: 18,
        fontWeight: 'bold',
    },
})