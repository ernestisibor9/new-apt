import React, { useCallback } from 'react';
import { StyleSheet, View, ActivityIndicator } from 'react-native';
import { WebView } from 'react-native-webview';
import { useFocusEffect } from 'expo-router';
import * as ScreenOrientation from 'expo-screen-orientation';
import Utils from './Utils';

const DailyPriceList = () => {

  // 🔄 Enable auto-rotation when screen is active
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
    <View style={styles.container}>
      <WebView
        source={{ uri: Utils.dailyPriceList }}
        style={{ flex: 1 }}
        startInLoadingState
        renderLoading={() => (
          <View style={styles.spinnerStyle}>
            <ActivityIndicator size="large" color={Utils.appRed} />
          </View>
        )}
        showsHorizontalScrollIndicator
        scalesPageToFit
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  spinnerStyle: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
  },
});

export default DailyPriceList;
