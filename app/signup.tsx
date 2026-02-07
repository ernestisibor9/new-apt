import React, { useCallback } from 'react';
import { StyleSheet, View, ActivityIndicator } from 'react-native';
import { WebView } from 'react-native-webview';
import { useFocusEffect } from 'expo-router';
import * as ScreenOrientation from 'expo-screen-orientation';
import Utils from './Utils'; // adjust path if needed

const SignUp = () => {

  // 🔄 Enable auto-rotation while this screen is focused
  useFocusEffect(
    useCallback(() => {
      ScreenOrientation.unlockAsync(); // allow all orientations

      return () => {
        // 🔒 Lock back to portrait when leaving the screen
        ScreenOrientation.lockAsync(
          ScreenOrientation.OrientationLock.PORTRAIT
        );
      };
    }, [])
  );

  return (
    <View style={styles.container}>
      <WebView
        source={{ uri: Utils.signUpUrl }}
        style={{ flex: 1 }}
        startInLoadingState
        renderLoading={() => (
          <View style={styles.spinnerStyle}>
            <ActivityIndicator size="large" color={Utils.appRed} />
          </View>
        )}
        showsHorizontalScrollIndicator={true}
        scalesPageToFit={true}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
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

export default SignUp;
