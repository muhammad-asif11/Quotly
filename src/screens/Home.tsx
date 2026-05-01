import React from 'react';
import { ScrollView, Text, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import RedditFeed from '../components/RedditQuotes/RedditFeed';
import Posts from '../components/UserPost/Posts';
import Avatar from '../components/Avatar';
import SocialIcon from '../share/SocialIcon';
import Logo from '../share/Logo';

const Home = (props: any) => {
  // console.log(props.route.params.username);
  return (
    <SafeAreaProvider>
      <ScrollView className="flex-1 bg-white">
        <View className="px-4 w-full">
          <View className="flex-row justify-between items-center py-5">
            <Logo />
            <SocialIcon />
          </View>
          <Avatar />
        </View>
        <Posts />
        {/* ====== Reddit Post Data ===== */}
        {/* <RedditPosts /> */}
        <RedditFeed />
      </ScrollView>
    </SafeAreaProvider>
  );
};

export default Home;
