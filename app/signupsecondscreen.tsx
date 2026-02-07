import React, { useRef, useState, useEffect } from 'react'
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Alert,
  ActivityIndicator,
  SafeAreaView
} from 'react-native'
import { useRouter, useLocalSearchParams } from 'expo-router'
import AsyncStorage from '@react-native-async-storage/async-storage'
import Utils from './Utils'

const DEFAULT_OTP_LENGTH = 5 // your email OTP is 5 digits

const pricealertsignupsecondscreen = () => {
  const router = useRouter()
  const params = useLocalSearchParams()
  const emailAddress = params.email as string
  const fromMarketPlace = params.fromMarketPlace === 'true'

  const [otpLength, setOtpLength] = useState(DEFAULT_OTP_LENGTH)
  const [otp, setOtp] = useState<string[]>(Array(DEFAULT_OTP_LENGTH).fill(''))
  const [isLoading, setLoading] = useState(false)

  const inputs = useRef<TextInput[]>([])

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
    if (joined.length === otpLength) {
      verifyOtp(joined)
    }
  }

  const handleBackspace = (key: string, index: number) => {
    if (key === 'Backspace' && !otp[index] && index > 0) {
      inputs.current[index - 1]?.focus()
    }
  }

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
        body: JSON.stringify({ email: emailAddress, otp: otpCode })
      })

      const responseJson = await response.json()

      if (response.status === 200) {
        await AsyncStorage.setItem('otp', otpCode)
        setLoading(false)

        if (fromMarketPlace) {
          await subscribeToNews()
        } else {
          router.replace('/verification_success')
        }
      } else {
        setLoading(false)
        Alert.alert('Error', 'Invalid OTP. Please try again.')
      }
    } catch {
      setLoading(false)
      Alert.alert('Error', 'Network error. Please try again.')
    }
  }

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
        body: JSON.stringify({ email: emailAddress, otp: savedOtp })
      })

      if (response.status === 200) {
        setLoading(false)
        router.replace('/market-news-verification')
      } else {
        setLoading(false)
        Alert.alert('Error', 'Subscription failed.')
      }
    } catch {
      setLoading(false)
      Alert.alert('Error', 'Network error.')
    }
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <Text style={styles.title}>Check your email</Text>
        <Text style={styles.subtitle}>We just sent a code to {emailAddress}</Text>
        <Text style={styles.subtitle}>
          Enter the {otpLength}-digit code to verify your account
        </Text>

        {/* OTP Boxes */}
        <View style={styles.otpRow}>
          {otp.map((digit, index) => (
            <TextInput
              key={index}
              ref={(ref) => (inputs.current[index] = ref!)}
              value={digit}
              onChangeText={(text) => handleChange(text, index)}
              onKeyPress={({ nativeEvent }) =>
                handleBackspace(nativeEvent.key, index)
              }
              keyboardType="number-pad"
              maxLength={1}
              style={styles.otpBox}
            />
          ))}
        </View>

        {isLoading && <ActivityIndicator size="large" color="#c41328" style={{ marginTop: 20 }} />}

        <TouchableOpacity
          style={[
            styles.button,
            { opacity: otp.join('').length === otpLength ? 1 : 0.5 }
          ]}
          disabled={otp.join('').length !== otpLength || isLoading}
          onPress={() => verifyOtp(otp.join(''))}
        >
          <Text style={styles.buttonText}>VERIFY EMAIL</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>
          APT Securities and Funds Limited is registered and regulated by the
          Securities and Exchange Commission, Nigeria (SEC).
        </Text>
      </View>
    </SafeAreaView>
  )
}

export default pricealertsignupsecondscreen

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#fff' },
  container: { flex: 1, padding: 20 },
  title: { fontSize: 26, fontWeight: '600', marginBottom: 12 },
  subtitle: { fontSize: 14, color: '#75777B', marginBottom: 12 },
  otpRow: { flexDirection: 'row', justifyContent: 'space-between', marginVertical: 20 },
  otpBox: {
    width: 50,
    height: 56,
    borderWidth: 1,
    borderColor: '#EAEBEB',
    borderRadius: 10,
    textAlign: 'center',
    fontSize: 20,
    backgroundColor: '#FDFBFF'
  },
  button: {
    backgroundColor: '#c41328',
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10
  },
  buttonText: { color: '#fff', fontWeight: '700' },
  footer: { borderTopWidth: 1, borderTopColor: '#E5E7EB', padding: 12 },
  footerText: { fontSize: 12, color: '#5A5D61', textAlign: 'center' }
})
