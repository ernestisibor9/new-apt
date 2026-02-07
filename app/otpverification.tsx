import React, { useState } from 'react'
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  Alert,
  ActivityIndicator
} from 'react-native'
import { useRouter, useLocalSearchParams } from 'expo-router'
import Utils from './Utils'
import { SafeAreaView } from 'react-native-safe-area-context'

const otpverification = () => {
  const { email } = useLocalSearchParams() // email passed from MarketNews
  const [otp, setOtp] = useState('')
  const [isLoading, setLoading] = useState(false)
  const router = useRouter()

  const verifyOtp = async () => {
    if (!otp.trim()) return Alert.alert('Error', 'Please enter OTP.')

    try {
      setLoading(true)
      const res = await fetch(`${Utils.baseUrl}verify-otp`, {
        method: 'POST',
        headers: {
          Authorization: 'Bearer Y0aUT5i7AmLRPBgD8lmY',
          Accept: 'application/json',
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ email, otp })
      })
      const json = await res.json()

      if (res.status === 200) {
        Alert.alert('Success', 'Email verified!')
        router.push({
          pathname: '/verificationsuccess',
          params: { email }
        })
      } else {
        Alert.alert('Error', json.message || 'OTP is invalid.')
      }
    } catch (err) {
      console.log(err)
      Alert.alert('Error', 'Network error.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Enter OTP sent to {email}</Text>
      <TextInput
        style={styles.input}
        placeholder='Enter OTP'
        keyboardType='numeric'
        value={otp}
        onChangeText={setOtp}
      />
      <TouchableOpacity
        style={styles.button}
        onPress={verifyOtp}
        disabled={isLoading}
      >
        {isLoading ? (
          <ActivityIndicator color='#fff' />
        ) : (
          <Text style={styles.buttonText}>Verify OTP</Text>
        )}
      </TouchableOpacity>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, justifyContent: 'center' },
  title: {
    fontSize: 18,
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 16
  },
  input: {
    borderWidth: 1,
    borderColor: '#E0E2EB',
    borderRadius: 8,
    padding: 16,
    marginBottom: 16
  },
  button: {
    backgroundColor: '#c41328',
    padding: 12,
    borderRadius: 6,
    alignItems: 'center'
  },
  buttonText: { color: '#fff', fontWeight: 'bold' }
})

export default otpverification
