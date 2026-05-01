import React, { useEffect, useState } from 'react';
import { FlatList, ActivityIndicator } from 'react-native';
import PostCard from './PostCard';

export default function RedditFeed() {
  const [posts, setPosts] = useState<any[]>([]);
  const [after, setAfter] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const fetchPosts = () => {
    if (loading) return;
    setLoading(true);

    fetch(
      `https://www.reddit.com/r/wallpapers.json?limit=10${
        after ? `&after=${after}` : ''
      }`,
    )
      .then(res => res.json())
      .then(json => {
        const newPosts = json.data.children
          .map((item: any) => {
            const image = item.data.preview?.images?.[0]?.source?.url?.replace(
              /&amp;/g,
              '&',
            );

            if (!image) return null;

            return {
              id: item.data.id,
              title: item.data.title,
              author: item.data.author,
              image,
              comments: item.data.num_comments,
            };
          })
          .filter(Boolean);
        // console.log(newPosts);

        setPosts(prev => [...prev, ...newPosts]);
        setAfter(json.data.after);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  return (
    <FlatList
      data={posts}
      keyExtractor={item => item.id}
      renderItem={({ item }) => <PostCard {...item} />}
      onEndReached={fetchPosts}
      onEndReachedThreshold={0.7}
      ListFooterComponent={loading ? <ActivityIndicator /> : null}
      className="px-4 bg-gray-100"
    />
  );
}
