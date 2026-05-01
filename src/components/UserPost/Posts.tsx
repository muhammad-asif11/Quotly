import React from 'react';
import { ScrollView, Text, View } from 'react-native';
import Profile from '../../share/UserProfle';
import Button from '../../share/Button';
import HashTages from '../../share/HashTages';
import Like from '../../share/userInterest/Likes';
import Comment from '../../share/userInterest/Comment';
import Share from '../../share/userInterest/Share';
import Edits from '../../share/userInterest/Edits';
import QuoteCard from '../../share/Quotes/QuoteCard';
import Quotes from '../../share/Quotes/Quotes';

const Posts = () => {
  return (
    <ScrollView>
      <View className="flex gap-5 py-5 px-4">
        <Profile
          src={require('../../../assets/images/Annie.png')}
          title="Nancy Morro"
          time="2h ago"
        />
        <View className="w-40">
          <Button
            title="Quotagonist"
            icon="trophy"
            onPress={() => console.log('change text')}
          />
        </View>
      </View>
      {/* ====== Quotes =====*/}
      <View>
        <QuoteCard
          src={require('../../../assets/images/LifeFocus.png')}
          title="When life gets blurry..."
          subtitle="— Anonymous"
        />
        
        {/* <Quotes /> */}
      </View>
      <HashTages
        value={`#lifequote #quotly #trending`}
        // onChangeText={setHashtags}
      />

      {/* ===== User Interest ===== */}
      <View className="flex-row justify-between items-center px-4 py-3">
        <View className="flex-row gap-6">
          <Like count="1.2k" />
          <Comment count="45" />
          <Share />
        </View>
        <Edits onPress={() => console.log('Edit post')} />
      </View>
      <Quotes/>
    </ScrollView>
  );
};

export default Posts;
