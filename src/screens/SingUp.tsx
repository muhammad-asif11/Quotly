import { useState } from 'react';
import { View, Text, TextInput, Alert } from 'react-native';
// import { registerUser } from '../services/auth';
import Button from '../share/Button';
import { useNavigation } from '@react-navigation/native';
import { registerUser } from '../api/auth';

const SignUp = () => {
  const navigation = useNavigation();
  const [name, setName] = useState('');
  const [surname, setsurname] = useState('');
  const [number, setNumber] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const UserCredential = async () => {
    if (!name || !surname || !email || !password) {
      Alert.alert('Error', 'Field Required');
      return;
    }
    try {
      await registerUser(name, surname, number, email, password);
      Alert.alert('success', 'Registerd Successfull');
      navigation.navigate('Login' as never);
    } catch (error: any) {
      Alert.alert('Error', error.message);
    }
  };
  return (
    <View className="flex-1 bg-[#FAF7F2] px-6 pt-14">
      <Text className="text-2xl text-center font-bold text-black mb-8">
        Join our community today!
      </Text>
      {/* Title */}
      <Text className="text-2xl font-bold text-black mb-8">Sign Up</Text>

      {/* First + Last Name */}
      <View className="flex-row gap-4 mb-4">
        <TextInput
          placeholder="First Name"
          value={name}
          onChangeText={setName}
          placeholderTextColor="#888"
          className="flex-1 bg-LightBrand rounded-full px-5 py-4 text-black"
        />
        <TextInput
          placeholder="Surname"
          value={surname}
          onChangeText={setsurname}
          placeholderTextColor="#888"
          className="flex-1 bg-LightBrand rounded-full px-5 py-4 text-black"
        />
      </View>

      {/* Mobile */}
      <TextInput
        placeholder="Mobile Phone (Optional)"
        value={number}
        onChangeText={setNumber}
        placeholderTextColor="#888"
        className="bg-LightBrand rounded-full px-5 py-4 mb-4 text-black"
      />

      {/* Email */}
      <TextInput
        placeholder="Email Address"
        value={email}
        onChangeText={setEmail}
        placeholderTextColor="#888"
        keyboardType="email-address"
        autoCapitalize="none"
        className="bg-LightBrand rounded-full px-5 py-4 mb-4 text-black"
      />

      {/* Password */}
      <TextInput
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        placeholderTextColor="#888"
        secureTextEntry
        className="bg-LightBrand rounded-full px-5 py-4 mb-6 text-black"
      />

      {/*==== Create Account ===== */}
      <Button
        title="create Account"
        className="border bg-brand border-brand rounded-full px-6 py-2"
        TxtClass="text-center text-white"
        onPress={UserCredential}
      />

      {/* Terms */}
      <Text className="text-center text-gray-600 text-sm mb-6">
        By signing up, you agree to our terms and conditions.
      </Text>

      {/* Facebook */}
      <Button
        title="Sign Up with Facebook"
        className="bg-[#4267B2] py-4 rounded-full flex-row justify-center items-center mb-4"
        TxtClass="text-white font-semibold ml-3"
        icon="facebook-f"
        color="white"
      />
      <Button
        title="Sign Up with Google"
        className="border border-[#8B6F47] py-4 rounded-full flex-row justify-center items-center mb-4 bg-white"
        TxtClass="text-black font-semibold ml-3"
        icon="google"
        color="#DB4437"
      />
      {/* Apple */}
      <Button
        title="Sign Up with Apple"
        className="bg-black py-4 rounded-full flex-row justify-center items-center"
        TxtClass="text-white font-semibold ml-3"
        icon="apple"
        color="#fff"
      />
    </View>
  );
};
export default SignUp;
