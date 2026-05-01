import { View, Text, TextInput } from 'react-native';
import { useState } from 'react';
import Button from '../share/Button';
import { loginUser } from '../api/auth';

export default function Login({ setIsLoggedIn }: any) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const onLogin = async () => {
    try {
      const res = await loginUser(email, password);
      console.log('TOKEN:', res.token);
      setIsLoggedIn(true);
    } catch (err: any) {
      console.log(err.response?.data || err.message);
    }
  };
  return (
    <View className="flex-1 justify-center px-6 bg-white">
      <Text className="text-2xl font-bold mb-6 text-center">Login</Text>

      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
        placeholderTextColor="#888"
        className="bg-LightBrand rounded-full px-5 py-4 mb-4 text-black"
      />

      <TextInput
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        placeholderTextColor="#888"
        secureTextEntry
        className="bg-LightBrand rounded-full px-5 py-4 mb-4 text-black"
      />

      <Button
        title="Sign In"
        className="border bg-brand border-brand rounded-full px-6 py-2"
        TxtClass="text-white text-center text-lg"
        onPress={onLogin}
      />
    </View>
  );
}
