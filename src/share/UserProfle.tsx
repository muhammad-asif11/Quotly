import React from 'react';
import { Text, View, Image } from 'react-native';
import Button from './Button';
// import '../utill/Quotes'
type Props = {
  src: any;
  title: string;
  time: any;
};
const UserProfile = ({ src, title, time }: Props) => {
  return (
    <View className="flex-row items-center justify-between">
      <View className="flex-row items-center gap-5">
        <Image source={src} />
        <View className="flex gap-3">
            {/* ===== Author ==== */}
          <Text id='author' className="text-[15px]">{title}</Text>
          <Text className="text-sm">{time}</Text>
        </View>
      </View>

      <Button title="Follow" />
    </View>
  );
};

export default UserProfile;
