import Icon from 'react-native-vector-icons/FontAwesome5';

import { View } from 'react-native';
export default function SocialIcon() {
  return (
    <View className="flex-row gap-4">
      <Icon name="heart" size={28} color="#000" />
      <Icon name="facebook-messenger" size={28} color="#000" />
    </View>
  );
}
