import React, { useCallback } from 'react';
import { View, Text, ScrollView, StyleSheet} from 'react-native';
import { useLocalSearchParams, useFocusEffect } from 'expo-router';
import * as ScreenOrientation from 'expo-screen-orientation';
import moment from 'moment';
import { SafeAreaView } from 'react-native-safe-area-context';


const MarketNewDetail = () => {
  const params = useLocalSearchParams();
  const newsItem = params.data ? JSON.parse(params.data as string) : {};

  // 🔄 Enable auto-rotation on this screen
  useFocusEffect(
    useCallback(() => {
      ScreenOrientation.unlockAsync();

      return () => {
        // 🔒 Lock back to portrait when leaving
        ScreenOrientation.lockAsync(
          ScreenOrientation.OrientationLock.PORTRAIT
        );
      };
    }, [])
  );

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#fff' }}>
    <View style={Style.container}>
      <ScrollView contentContainerStyle={{ paddingBottom: 24, flexGrow: 1 }}>
        <Text style={Style.title}>{newsItem.title || 'No title'}</Text>

        <View style={Style.metaContainer}>
          <Text style={Style.source}>
            {newsItem.source || 'Source not available'}
          </Text>
          <Text style={Style.time}>
            {newsItem.updated_at
              ? moment(newsItem.updated_at).format('LLL')
              : ''}
          </Text>
        </View>

        <Text style={Style.content}>
          {newsItem.body || 'No content available.'}
        </Text>
      </ScrollView>

      {/* Sticky Footer */}
      <View style={Style.fixedFooter2}>
        <Text style={Style.caveatText}>
          APT Securities and Funds Limited is registered and regulated by the
          Securities and Exchange Commission, Nigeria (SEC) as a Broker-Dealer
          and Issuing House.
        </Text>
      </View>
    </View>
    </SafeAreaView>
  );
};

const Style = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 12,
    marginHorizontal: 16,
    marginTop: 16,
    color: '#151618',
  },
  metaContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: 16,
    marginBottom: 16,
  },
  source: { fontSize: 14, color: '#75777B' },
  time: { fontSize: 14, color: '#75777B' },
  content: {
    fontSize: 16,
    lineHeight: 22,
    color: '#2D2F35',
    marginHorizontal: 16,
  },

  fixedFooter2: {
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
    paddingVertical: 10,
    backgroundColor: '#FFFFFF',
  },
  caveatText: {
    fontSize: 12,
    color: '#5A5D61',
    textAlign: 'center',
    marginHorizontal: 16,
    lineHeight: 16,
  },
});

export default MarketNewDetail;
