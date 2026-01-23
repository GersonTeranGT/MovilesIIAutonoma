import { createStackNavigator } from "@react-navigation/stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { NavigationContainer } from "@react-navigation/native";
import WelcomeScreen from "../screens/WelcomeScreen";
import RegistroScreen from "../screens/RegistroScreen";
import LoginScreen from "../screens/LoginScreen";
import LeerScreen from "../screens/LeerScreen";
import GuardarScreen from "../screens/GuardarScreen";
import AntDesign from '@expo/vector-icons/AntDesign';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();
//initialRouteName="Tab"
function MyStack() {
    return (
        <Stack.Navigator
            screenOptions={{
                headerStyle: {
                    backgroundColor: '#0f0c29',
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
                tabBarStyle:{
                    backgroundColor: '#0f0c29',
                    borderTopColor: "transparent"
                },
                headerStyle: {
                    backgroundColor: '#0f0c29',
                },
                headerTintColor: '#FFFFFF',
                headerTitleStyle: {
                    fontWeight: 'bold',
                },
            }}
        >
            <Tab.Screen name="Leer" component={LeerScreen} 
            options={{ tabBarIcon: () => <AntDesign name="unordered-list" size={24} color="white" />, title:"Mis peliculas" }}/>
            <Tab.Screen name="Guardar" component={GuardarScreen}
            options={{ tabBarIcon: () => <AntDesign name="plus" size={24} color="white" />, title:"Agregar peliculas" }}/>
            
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
