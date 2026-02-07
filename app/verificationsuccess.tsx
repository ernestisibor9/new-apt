import React from 'react'
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image
} from 'react-native'
import { useRouter, useLocalSearchParams } from 'expo-router'
import { SafeAreaView } from 'react-native-safe-area-context'


const VerificationSuccessScreen = () => {
  const { email } = useLocalSearchParams()
  const router = useRouter()

  return (
    <SafeAreaView style={styles.container}>
      <View style={{ alignItems: 'center', marginTop: 80 }}>
        <Image
          source={require('../assets/images/success_tick-removebg.png')}
          style={styles.image}
        />
        <Text style={styles.title}>Success</Text>
        <Text style={styles.text}>
          Your email has been verified. You can now proceed to price alerts.
        </Text>
      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={() =>
          router.push({ pathname: '/pricealertsignupfirstscreen', params: { email } })
        }
      >
        <Text style={styles.buttonText}>Proceed</Text>
      </TouchableOpacity>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'space-between',
    padding: 24,
    backgroundColor: '#fff'
  },
  image: { width: 150, height: 150 },
  title: {
    fontSize: 24,
    fontWeight: '600',
    marginTop: 24,
    textAlign: 'center'
  },
  text: { fontSize: 16, textAlign: 'center', marginTop: 8, color: '#75777B' },
  button: {
    backgroundColor: '#c41328',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 32
  },
  buttonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 }
})

export default VerificationSuccessScreen
