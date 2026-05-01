import React from 'react';
import { TouchableOpacity, Text } from 'react-native';
type Props = {
  onPress?: () => void;
};
const EditButton = ({ onPress }: Props) => (
  <TouchableOpacity onPress={onPress} className="p-2">
    <Text className="text-3xl">...</Text>
  </TouchableOpacity>
);

export default EditButton;
