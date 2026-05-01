import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome5';

type Props = {
  title: string;
  icon?: string; // optional
  onPress?: () => void;
  className?: string;
  TxtClass?: string;
  color?: string;
};

const Button = ({
  title,
  icon,
  onPress,
  className,
  TxtClass,
  color,
}: Props) => {
  return (
    <TouchableOpacity onPress={onPress} className={className}>
      {icon && <Icon name={icon} size={18} color={color} />}
      <Text className={TxtClass}>{title}</Text>
    </TouchableOpacity>
  );
};

export default Button;
