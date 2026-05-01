import React, { useEffect, useState } from 'react';
import { ScrollView, Text, View, ActivityIndicator, Image } from 'react-native';

type RedditPost = {
  id: string;
  title: string;
  author: string;
  url: any;
};

export default function RedditPosts() {
  const [posts, setPosts] = useState<RedditPost[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('https://www.reddit.com/r/quotes.json')
      .then(res => res.json())
      .then(data => {
        const items = data.data.children.map((item: any) => ({
          id: item.data.id,
          title: item.data.title,
          author: item.data.author,
          url: item.data.url,
        }));
        console.log(data);
        setPosts(items);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) return <ActivityIndicator size="large" />;

  return (
    <ScrollView className="px-4">
      {posts.map(post => (
        <View key={post.id} className="mb-4 p-4 bg-white rounded-xl">
          <Text className="text-black font-bold">{post.title}</Text>
          <Image src={post.url} />
          <Text className="text-gray-500 mt-1 text-right">{post.author}</Text>
        </View>
      ))}
    </ScrollView>
  );
}
