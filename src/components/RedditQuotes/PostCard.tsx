import React from 'react';
import { View, Text, Image, TouchableOpacity, Share } from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome';

type Props = {
  title: string;
  author: string;
  image: string;
  comments: number;
};

export default function PostCard({ title, author, image, comments }: Props) {
  const onShare = async () => {
    await Share.share({
      message: `${title} — u/${author}`,
    });
  };

  return (
    <View className="mb-6 bg-white rounded-2xl overflow-hidden shadow">
      {/* Image */}
      <Image source={{ uri: image }} className="w-full h-[300px]" />

      {/* Content */}
      <View className="p-4">
        <Text className="text-black text-lg font-bold">{title}</Text>
        <Text className="text-gray-500 mt-1">— u/{author}</Text>

        {/* Actions */}
        <View className="flex-row justify-between mt-4">
          <TouchableOpacity className="flex-row items-center gap-2">
            <Icon name="heart-o" size={22} color="red" />
            <Text>Like</Text>
          </TouchableOpacity>

          <TouchableOpacity className="flex-row items-center gap-2">
            <Icon name="comment-o" size={22} />
            <Text>{comments}</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={onShare}>
            <Icon name="share-alt" size={22} />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}
