import { Image, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

type Props = {
  src: any;
  title: string;
  subtitle: string;
};

export default function QuoteCard({ src, title, subtitle }: Props) {
  return (
    <SafeAreaView>
      <Text className="text-black text-[15px] p-4">
        {title}
      </Text>

      <View className="relative w-full">
        <Image source={src} className="w-full h-[400px]" />

        <Text className="absolute top-1/2 w-11/12 self-center text-white text-2xl text-center px-4">
          {subtitle}
        </Text>
      </View>
    </SafeAreaView>
  );
}
