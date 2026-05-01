import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Login from '../screens/Login';
import SingUp from '../screens/SingUp';

const Stack = createNativeStackNavigator();

export default function AuthStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="SignUp" component={SingUp} />
      <Stack.Screen name="Login" component={Login} />
    </Stack.Navigator>
  );
}
