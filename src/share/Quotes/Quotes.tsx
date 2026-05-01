import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  ScrollView,
  Text,
  View,
  SafeAreaView,
} from 'react-native';

type Quote = {
  a: string;
  q: string;
};

export default function Quotes() {
  const [quotes, setQuotes] = useState<Quote[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const URL = 'https://zenquotes.io/api/quotes';

  useEffect(() => {
    Quotation();
  }, []);

  async function Quotation() {
    try {
      setLoading(true);
      const resp = await fetch(URL);
      const data: Quote[] = await resp.json();

      const top5Quotes = data.slice(0, 5);
      setQuotes(top5Quotes);
      setLoading(false);
    } catch (err: any) {
      setError(err.message);
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <View className="flex-1 justify-center items-center">
        <ActivityIndicator size="large" color="#0000ff" />
      </View>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <ScrollView className="p-4">
        <Text className="text-3xl font-bold text-center mb-6">Quotes</Text>

        {quotes.map((item, index) => (
          <View
            key={index}
            className="mb-4 p-4 rounded-xl bg-white 
                     shadow-lg shadow-black/20 
                     border border-gray-100"
          >
          
            <Text className="text-lg italic text-gray-800 mb-2">
              "{item.q}"
            </Text>
            <Text className="text-right font-bold text-gray-600">
              - {item.a}
            </Text>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}
