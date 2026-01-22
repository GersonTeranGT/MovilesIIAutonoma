import { createStackNavigator } from "@react-navigation/stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { NavigationContainer } from "@react-navigation/native";
import WelcomeScreen from "../screens/WelcomeScreen";
import RegistroScreen from "../screens/RegistroScreen";
import LoginScreen from "../screens/LoginScreen";
import LeerScreen from "../screens/LeerScreen";
import GuardarScreen from "../screens/GuardarScreen";
import ActualizarScreen from "../screens/ActualizarScreen";
import EliminarScreen from "../screens/EliminarScreen";

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();
//initialRouteName="Tab"
function MyStack() {
    return (
        <Stack.Navigator
            screenOptions={{
                headerStyle: {
                    backgroundColor: "#37383a",
                },
                headerTintColor: '#FFFFFF',
                headerTitleStyle: {
                    fontWeight: 'bold',
                },
            }}
        >
            <Stack.Screen name="Welcome" component={WelcomeScreen} options={{ headerShown: false }} />
            <Stack.Screen name="Registro" component={RegistroScreen} />
            <Stack.Screen name="Login" component={LoginScreen} />
            <Stack.Screen name="Tab" component={MyTab} options={{ headerShown: false }} />
        </Stack.Navigator>
    )
}

function MyTab() {
    return (
        <Tab.Navigator
            screenOptions={{
                headerStyle: {
                    backgroundColor: "#37383a",
                },
                headerTintColor: '#FFFFFF',
                headerTitleStyle: {
                    fontWeight: 'bold',
                },
            }}
        >
            <Tab.Screen name="Leer" component={LeerScreen} />
            <Tab.Screen name="Guardar" component={GuardarScreen} />
            <Tab.Screen name="Editar" component={ActualizarScreen} />
            <Tab.Screen name="Eliminar" component={EliminarScreen} />
        </Tab.Navigator>
    )
}

export default function MainNav() {
    return (
        <NavigationContainer>
            <MyStack />
        </NavigationContainer>
    )
}
