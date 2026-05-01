import { Image, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function Logo() {
  return (
    <SafeAreaView>
      <View className="w-full">
        <Image
          source={require('../../assets/images/Quotly.png')}
          className="w-30"
          resizeMode="cover"
        />
      </View>
    </SafeAreaView>
  );
}
