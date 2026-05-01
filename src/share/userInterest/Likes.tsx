// components/Like.tsx
import React from 'react';
import { Text, View, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome5';

type Props = {
  count: number | string;
  onPress?: () => void;
};

const Like = ({ count, onPress }: Props) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      className="flex-row items-center gap-2"
    >
      <Icon name="heart" size={18} color="#8B6F47" />
      <Text className="text-[#8B6F47] text-[14px]">{count}</Text>
    </TouchableOpacity>
  );
};

export default Like;
