import React from 'react'
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useRouter } from 'expo-router'

export default function Index () {
  const router = useRouter()

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#FFFFFF' }}>
      <ScrollView
        contentContainerStyle={{ flexGrow: 1, justifyContent: 'space-between' }}
      >
        <View style={Style.backgroundContainer}>
          <View style={{ width: '100%', alignItems: 'center' }}>
            <Image
              source={require('../assets/images/logo.jpg')}
              style={Style.logoImage}
              resizeMode='contain'
            />

            <Image
              source={require('../assets/images/plant.jpg')}
              resizeMode='cover'
              style={Style.imageCenter}
            />

            <Text style={Style.title}>Buy stock with good fundamentals</Text>

            <Text style={Style.subtitle}>
              You can make gold coins around it
            </Text>
          </View>

          <View
            style={{ width: '100%', alignItems: 'center', marginBottom: 8 }}
          >
            <TouchableOpacity
              style={[Style.filledButton, { marginBottom: 12 }]}
              onPress={() => router.push('/marketnews')}
            >
              <Text style={Style.filledButtonText}>Market News</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[Style.filledButton, { marginBottom: 12 }]}
              onPress={() => router.push('/dailypricelist')}
            >
              <Text style={Style.filledButtonText}>Daily Price List</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={Style.filledButton}
              onPress={() => router.push('/login')}
            >
              <Text style={Style.filledButtonText}>Login</Text>
            </TouchableOpacity>

            <View style={Style.compoundButtonContainer}>
              <Text style={Style.textUnderButton}>Don't have an account?</Text>

              <TouchableOpacity onPress={() => router.push('/signup')}>
                <Text
                  style={[
                    Style.textUnderButton,
                    { color: '#c41328', marginStart: 4 }
                  ]}
                >
                  Sign up
                </Text>
              </TouchableOpacity>
            </View>

            <View style={Style.footerContainer}>
              <TouchableOpacity onPress={() => router.push('/pricechart')}>
                <Text style={Style.bottomButtons}>Price Chart</Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => router.push('/pricealertsignupfirstscreen')}
              >
                <Text style={Style.bottomButtons}>Price Alert</Text>
              </TouchableOpacity>
            </View>

            {/* <Text style={Style.caveatText}>
              APT Securities and Funds Limited is registered and regulated by
              the Securities and Exchange Commission, Nigeria (SEC) as a
              Broker-Dealer and Issuing House.
            </Text> */}
          </View>
        </View>
      </ScrollView>

      {/* FOOTER */}
      <View style={Style.fixedFooter2}>
        <Text style={Style.caveatText}>
          APT Securities and Funds Limited is registered and regulated by the
          Securities and Exchange Commission, Nigeria (SEC) as a Broker-Dealer
          and Issuing House.
        </Text>
      </View>
    </SafeAreaView>
  )
}

const Style = StyleSheet.create({
  backgroundContainer: {
    alignItems: 'center',
    flex: 1,
    justifyContent: 'space-between'
  },
  logoImage: {
    marginTop: 32
  },
  imageCenter: {
    width: '100%',
    height: 250,
    marginEnd: 8,
    marginStart: 8,
    marginTop: 32
  },
  title: {
    textAlign: 'center',
    fontWeight: '600',
    fontSize: 24,
    color: '#151618',
    marginBottom: 8,
    marginTop: 16
  },
  subtitle: {
    textAlign: 'center',
    fontWeight: '500',
    fontSize: 16,
    marginBottom: 16,
    color: '#5A5D61'
  },
  filledButton: {
    backgroundColor: '#c41328',
    width: '80%',
    padding: 12,
    borderRadius: 6,
    alignSelf: 'center',
    marginBottom: 4
  },
  filledButtonText: {
    textAlign: 'center',
    fontWeight: 'bold',
    color: '#ffffff',
    textTransform: 'uppercase',
    lineHeight: 16
  },
  compoundButtonContainer: {
    flexDirection: 'row',
    alignSelf: 'center',
    marginBottom: 42
  },
  textUnderButton: {
    fontWeight: '400',
    color: '#5A5D61'
  },
  footerContainer: {
    flexDirection: 'row',
    width: '90%',
    justifyContent: 'space-between'
  },
  bottomButtons: {
    color: '#2A58A3',
    fontWeight: '700'
  },
  caveatText: {
    fontSize: 12,
    color: '#5A5D61',
    textAlign: 'center',
    marginTop: 24,
    marginHorizontal: 16,
    marginBottom: 16,
    lineHeight: 16
  },
  fixedFooter2: {
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
    paddingVertical: 10,
    backgroundColor: '#FFFFFF'
  }
})
