import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
  Image,
  useWindowDimensions,
  ScrollView
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import Utils from './Utils';
import AntDesign from '@expo/vector-icons/AntDesign';
import * as ScreenOrientation from 'expo-screen-orientation';

const isValidEmail = (email: string) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

const pricealertsignupfirstscreen = () => {
  const [emailAddress, setEmailAddress] = useState('');
  const [isLoading, setLoading] = useState(false);
  const router = useRouter();
  const { width, height } = useWindowDimensions();
  const isLandscape = width > height;

  useEffect(() => {
    // Unlock screen rotation
    const unlockOrientation = async () => {
      await ScreenOrientation.unlockAsync(ScreenOrientation.OrientationLock.DEFAULT);
    };
    unlockOrientation();

    // Lock portrait when leaving screen
    return () => {
      ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.PORTRAIT_UP);
    };
  }, []);

  const sendOtp = async () => {
    try {
      setLoading(true);

      const response = await fetch(`${Utils.baseUrl}send-otp`, {
        method: 'POST',
        headers: {
          Authorization: 'Bearer Y0aUT5i7AmLRPBgD8lmY',
          Accept: 'application/json',
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ email: emailAddress })
      });

      const responseJson = await response.json();

      if (response.status === 201) {
        const { otp } = responseJson.data;
        setLoading(false);
        router.push({
          pathname: '/pricealertsignupsecondscreen',
          params: { email: emailAddress, otp, fromMarketPlace: 'false' }
        });
      } else {
        setLoading(false);
        Alert.alert('Error', 'One or more errors occurred. Please try again.');
      }
    } catch (error) {
      setLoading(false);
      Alert.alert('Error', 'Network error. Please try again.');
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={[
          styles.container,
          isLandscape && { flexDirection: 'row', justifyContent: 'space-around' }
        ]}
        keyboardShouldPersistTaps='handled'
      >
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()}>
            <Text style={styles.backArrow}>
              <AntDesign name='arrow-left' size={24} color='black' />
            </Text>
          </TouchableOpacity>
          <Image source={require('../assets/images/logo.jpg')} style={styles.logo} />
          <View style={{ width: 24 }} />
        </View>

        <View style={[styles.content, isLandscape && { width: '40%', alignSelf: 'center' }]}>
          <Text style={styles.title}>Please provide your {'\n'}email address</Text>
          <Text style={styles.subtitle}>This is required to confirm your identity</Text>

          <TextInput
            placeholder='Email Address'
            keyboardType='email-address'
            autoCapitalize='none'
            value={emailAddress}
            onChangeText={setEmailAddress}
            style={[styles.input, { borderColor: emailAddress.length === 0 ? '#EAEBEB' : '#c41328' }]}
          />

          {isLoading && <ActivityIndicator size='large' color='#c41328' style={styles.loader} />}
        </View>

        <TouchableOpacity
          style={[
            styles.button,
            {
              backgroundColor: emailAddress.length === 0 || isLoading ? 'rgba(196,19,40,0.4)' : '#c41328'
            },
            isLandscape && { marginVertical: 0, alignSelf: 'center' }
          ]}
          disabled={emailAddress.length === 0 || isLoading}
          onPress={() => {
            if (isValidEmail(emailAddress)) sendOtp();
            else Alert.alert('Error', 'Please enter a valid email address');
          }}
        >
          <Text style={styles.buttonText}>CONTINUE</Text>
        </TouchableOpacity>

        <View style={[styles.footer, isLandscape && { width: '40%', alignSelf: 'center' }]}>
          <Text style={styles.footerText}>
            APT Securities and Funds Limited is registered and regulated by the
            Securities and Exchange Commission, Nigeria (SEC) as a Broker-Dealer and Issuing House.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default pricealertsignupfirstscreen;


const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#ffffff' },
  container: {
    flexGrow: 1,
    backgroundColor: '#ffffff',
    justifyContent: 'space-between',
    paddingVertical: 20
  },
  header: {
    height: 60,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB'
  },
  backArrow: { fontSize: 22, color: '#000' },
  logo: { width: 40, height: 40, resizeMode: 'contain' },
  content: { paddingHorizontal: 20, paddingTop: 5 },
  title: {
    fontSize: 26,
    fontWeight: '600',
    color: '#151618',
    marginBottom: 12
  },
  subtitle: { fontSize: 14, color: '#75777B', marginBottom: 24 },
  input: {
    width: '100%',
    borderWidth: 1,
    borderRadius: 10,
    paddingVertical: 16,
    paddingHorizontal: 14,
    fontSize: 16,
    backgroundColor: '#FFFFFF',
    color: '#000'
  },
  loader: { marginTop: 20 },
  button: {
    marginHorizontal: 20,
    paddingVertical: 16,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 20
  },
  buttonText: { color: '#FFFFFF', fontWeight: '700', letterSpacing: 1 },
  footer: {
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
    paddingVertical: 12,
    paddingHorizontal: 16
  },
  footerText: {
    fontSize: 12,
    color: '#5A5D61',
    textAlign: 'center',
    lineHeight: 16
  }
})
