import React, { useState, useCallback } from 'react';
import { StyleSheet, View, ActivityIndicator } from 'react-native';
import { WebView } from 'react-native-webview';
import { useFocusEffect } from 'expo-router';
import * as ScreenOrientation from 'expo-screen-orientation';
import Utils from './Utils';

const Login = () => {
  const [isLoading, setLoading] = useState(true);

  // 🔄 Enable auto-rotation when this screen is focused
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
        source={{ uri: Utils.loginUrl }}
        style={{ flex: 1 }}
        startInLoadingState
        onLoadEnd={() => setLoading(false)}
        renderLoading={() => (
          <View style={styles.spinnerStyle}>
            <ActivityIndicator size="large" color={Utils.appRed} />
          </View>
        )}
        showsHorizontalScrollIndicator
        scalesPageToFit
      />

      {/* Fallback loader */}
      {isLoading && (
        <View style={styles.spinnerStyle}>
          <ActivityIndicator size="large" color={Utils.appRed} />
        </View>
      )}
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

export default Login;
