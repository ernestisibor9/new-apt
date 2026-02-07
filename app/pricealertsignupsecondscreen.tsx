import React, { useRef, useState, useEffect } from 'react'
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Alert,
  ActivityIndicator,
  Image,
  useWindowDimensions,
  ScrollView
} from 'react-native'
import { AntDesign } from '@expo/vector-icons'
import { useRouter, useLocalSearchParams } from 'expo-router'
import AsyncStorage from '@react-native-async-storage/async-storage'
import Utils from './Utils'
import { SafeAreaView } from 'react-native-safe-area-context'
import * as ScreenOrientation from 'expo-screen-orientation'

const DEFAULT_OTP_LENGTH = 6

const pricealertsignupsecondscreen = () => {
  const router = useRouter()
  const params = useLocalSearchParams()

  const emailAddress = params.email as string
  const fromMarketPlace = params.fromMarketPlace === 'true'

  const [otpLength, setOtpLength] = useState(DEFAULT_OTP_LENGTH)
  const [otp, setOtp] = useState<string[]>(Array(DEFAULT_OTP_LENGTH).fill(''))
  const [isEnabled, setEnabled] = useState(false)
  const [isLoading, setLoading] = useState(false)

  const inputs = useRef<TextInput[]>([])
  const { width, height } = useWindowDimensions()
  const isLandscape = width > height

  // Unlock rotation when screen mounts
  useEffect(() => {
    const unlockOrientation = async () => {
      await ScreenOrientation.unlockAsync(ScreenOrientation.OrientationLock.DEFAULT)
    }
    unlockOrientation()

    // Lock back to portrait when leaving screen
    return () => {
      ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.PORTRAIT_UP)
    }
  }, [])

  useEffect(() => {
    inputs.current[0]?.focus()
  }, [otpLength])

  const handleChange = (text: string, index: number) => {
    if (!/^\d?$/.test(text)) return

    const newOtp = [...otp]
    newOtp[index] = text
    setOtp(newOtp)

    if (text && index < otpLength - 1) {
      inputs.current[index + 1]?.focus()
    }

    const joined = newOtp.join('')
    setEnabled(joined.length === otpLength)

    if (joined.length === otpLength) {
      verifyOtp(joined)
    }
  }

  const handleBackspace = (key: string, index: number) => {
    if (key === 'Backspace' && !otp[index] && index > 0) {
      inputs.current[index - 1]?.focus()
    }
  }

  /* VERIFY OTP */
  const verifyOtp = async (otpCode: string) => {
    try {
      setLoading(true)

      const response = await fetch(`${Utils.baseUrl}verify-otp`, {
        method: 'POST',
        headers: {
          Authorization: 'Bearer Y0aUT5i7AmLRPBgD8lmY',
          Accept: 'application/json',
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          email: emailAddress,
          otp: otpCode
        })
      })

      const responseJson = await response.json()

      if (response.status === 200) {
        // Dynamically set OTP length based on backend
        if (responseJson?.otp) {
          const backendOtpLength = responseJson.otp.length
          if (backendOtpLength !== otpLength) {
            setOtpLength(backendOtpLength)
            setOtp(Array(backendOtpLength).fill(''))
          }
        }

        await AsyncStorage.setItem('otp', otpCode)
        setLoading(false)

        if (fromMarketPlace) {
          await subscribeToNews()
        } else {
          router.replace('/verificationsuccess')
        }
      } else {
        setLoading(false)
        Alert.alert('Error', responseJson?.messages?.[0] ?? 'Invalid OTP')
      }
    } catch {
      setLoading(false)
      Alert.alert('Error', 'Network error')
    }
  }

  /* SUBSCRIBE */
  const subscribeToNews = async () => {
    try {
      setLoading(true)
      const savedOtp = await AsyncStorage.getItem('otp')

      const response = await fetch(`${Utils.baseUrl}subscription`, {
        method: 'POST',
        headers: {
          Authorization: 'Bearer Y0aUT5i7AmLRPBgD8lmY',
          Accept: 'application/json',
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          email: emailAddress,
          otp: savedOtp
        })
      })

      if (response.status === 200) {
        setLoading(false)
        router.replace('/marketnewsverification')
      } else {
        setLoading(false)
        Alert.alert('Error', 'Subscription failed')
      }
    } catch {
      setLoading(false)
      Alert.alert('Error', 'Network error')
    }
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={[
          styles.background,
          isLandscape && { flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center' }
        ]}
        keyboardShouldPersistTaps="handled"
      >
        {/* HEADER */}
        <View style={[styles.header, isLandscape && { width: '90%' }]}>
          <TouchableOpacity onPress={() => router.back()}>
            <AntDesign name="arrow-left" size={24} color="black" />
          </TouchableOpacity>

          <Image
            source={require('../assets/images/logo.jpg')}
            style={styles.logo}
          />

          <View style={{ width: 24 }} />
        </View>

        {/* BODY */}
        <View style={[styles.body, isLandscape && { width: '40%' }]}>
          <Text style={styles.title}>Check your email</Text>
          <Text style={styles.subtitle}>We just sent you a mail ({emailAddress})</Text>
          <Text style={styles.subtitle}>Enter the {otpLength}-digit code to verify your account</Text>

          {/* OTP INPUTS */}
          <View style={[styles.otpRow, isLandscape && { justifyContent: 'space-around', width: '100%' }]}>
            {otp.map((digit, index) => (
              <TextInput
                key={index}
                ref={(ref) => (inputs.current[index] = ref!)}
                value={digit}
                onChangeText={(text) => handleChange(text, index)}
                onKeyPress={({ nativeEvent }) => handleBackspace(nativeEvent.key, index)}
                keyboardType="number-pad"
                maxLength={1}
                style={[styles.otpBox, isLandscape && { width: 60, height: 60 }]}
              />
            ))}
          </View>

          {isLoading && <ActivityIndicator size="large" color="#c41328" style={{ marginTop: 28 }} />}
        </View>

        {/* BUTTON */}
        <TouchableOpacity
          style={[
            styles.button,
            { backgroundColor: isEnabled ? '#c41328' : 'rgba(255,0,0,0.4)' },
            isLandscape && { width: '40%', alignSelf: 'center', marginVertical: 16 }
          ]}
          disabled={!isEnabled || isLoading}
          onPress={() => verifyOtp(otp.join(''))}
        >
          <Text style={styles.buttonText}>VERIFY EMAIL</Text>
        </TouchableOpacity>

        {/* FOOTER */}
        <View style={[styles.footer, isLandscape && { width: '40%', alignSelf: 'center' }]}>
          <Text style={styles.footerText}>
            APT Securities and Funds Limited is registered and regulated by the
            Securities and Exchange Commission, Nigeria (SEC) as a Broker-Dealer
            and Issuing House.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}

export default pricealertsignupsecondscreen

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFFFFF'
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB'
  },

  logo: {
    width: 90,
    height: 28,
    resizeMode: 'contain'
  },

  background: {
    flexGrow: 1,
    justifyContent: 'space-between',
    paddingVertical: 20,
    paddingHorizontal: 8
  },

  body: {
    flex: 1,
    marginVertical: 12
  },

  title: {
    fontSize: 28,
    fontWeight: '600',
    marginBottom: 18,
    color: '#151618'
  },

  subtitle: {
    fontSize: 14,
    marginBottom: 18,
    color: '#75777B'
  },

  otpRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 12
  },

  otpBox: {
    width: 50,
    height: 56,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#EAEBEB',
    backgroundColor: '#FDFBFF',
    textAlign: 'center',
    fontSize: 20
  },

  button: {
    width: '90%',
    alignSelf: 'center',
    paddingVertical: 14,
    borderRadius: 6,
    marginBottom: 32
  },

  buttonText: {
    color: '#FFFFFF',
    fontWeight: '700',
    textAlign: 'center',
    textTransform: 'uppercase'
  },

  footer: {
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
    paddingVertical: 10
  },

  footerText: {
    fontSize: 12,
    color: '#5A5D61',
    textAlign: 'center'
  }
})
