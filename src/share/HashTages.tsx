import React from 'react';
import { TextInput } from 'react-native';
type Props = {
  value: string;
  onChangeText?: () => void;
};
const HashTages = ({ value, onChangeText }: Props) => (
  <TextInput
    className="text-brand p-2 text-base"
    value={value}
    onChangeText={onChangeText}
    placeholder="#AddHashtags"
    autoCapitalize="none"
  />
);

export default HashTages;
