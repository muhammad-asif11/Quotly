// components/Share.tsx
import React from 'react';
import { TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome5';

type Props = {
  onPress?: () => void;
};

const Share = ({ onPress }: Props) => {
  return (
    <TouchableOpacity onPress={onPress}>
      <Icon name="share" size={18} color="#8B6F47" />
    </TouchableOpacity>
  );
};

export default Share;
