import React from 'react';
import { ScrollView, View, Image, Text } from 'react-native';
import { Avatars } from '../utill/utill';

const Avatar = () => {
  return (
    <View className="flex-row gap-4">
      {Avatars.map(item => (
        <View key={item.id} className="items-center">
          <Image source={item.src} className="w-15 h-15 rounded-full" />
          {item.title ? (
            <Text className="text-black mt-2">{item.title}</Text>
          ) : null}
        </View>
      ))}
    </View>
  );
};

export default Avatar;
