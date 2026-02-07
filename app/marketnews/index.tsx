import React, { useState, useEffect } from 'react'
import {
  Alert,
  FlatList,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  TextInput,
  ActivityIndicator,
  Modal
} from 'react-native'
import { Entypo, FontAwesome } from '@expo/vector-icons'
import isEmail from 'validator/es/lib/isEmail'
import moment from 'moment'
import { useRouter } from 'expo-router'
import Utils from '../Utils'

const dotIcon = <Entypo name='dot-single' size={18} color='#75777B' />
const bellIcon = <FontAwesome name='bell-o' size={16} color='#FFFFFF' />

const MarketNews = () => {
  const [data, setData] = useState([])
  const [emailAddress, setEmailAddress] = useState('')
  const [isLoading, setLoading] = useState(false)
  const [modalVisible, setModalVisible] = useState(false)

  const router = useRouter()

  useEffect(() => {
    getAllMarketNews()
  }, [])

  const getAllMarketNews = async () => {
    try {
      setLoading(true)
      const res = await fetch(`${Utils.baseUrl}market-news`, {
        headers: {
          Authorization: 'Bearer Y0aUT5i7AmLRPBgD8lmY',
          Accept: 'application/json'
        }
      })
      const json = await res.json()
      if (res.status === 200) setData(json.data)
    } catch (e) {
      console.log(e)
    } finally {
      setLoading(false)
    }
  }

  const sendOtp = async () => {
    const email = emailAddress.trim()
    if (!email) return Alert.alert('Error', 'Please enter your email.')
    if (!isEmail(email))
      return Alert.alert('Error', 'Please enter a valid email.')

    try {
      setLoading(true)
      const res = await fetch(`${Utils.baseUrl}send-otp`, {
        method: 'POST',
        headers: {
          Authorization: 'Bearer Y0aUT5i7AmLRPBgD8lmY',
          Accept: 'application/json',
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ email })
      })
      const json = await res.json()
      if (res.status === 201) {
        setModalVisible(false)
        Alert.alert('OTP Sent', 'Check your email for the OTP!')
        // Navigate to OTP verification screen
        router.push({
          pathname: '/otpverification',
          params: { email }
        })
      } else {
        Alert.alert('Error', json.message || 'Something went wrong.')
      }
    } catch (err) {
      console.log(err)
      Alert.alert('Error', 'Network error. Try again.')
    } finally {
      setLoading(false)
    }
  }

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.flatListItemContainer}
      onPress={() =>
        router.push({
          pathname: `/marketnews/${item.id}`,
          params: { data: JSON.stringify(item) }
        })
      }
    >
      <Text style={styles.titleText}>{item.title}</Text>
      <View style={styles.itemDetailsContainer}>
        <Text style={styles.sourceText}>
          {item.source || 'Source not available'}
        </Text>
        <Text style={styles.sourceText}>{item.source ? dotIcon : ''}</Text>
        <Text style={styles.sourceTime}>
          {item.updated_at ? moment(item.updated_at).fromNow() : ''}
        </Text>
      </View>
    </TouchableOpacity>
  )

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#fff' }}>
      {isLoading && (
        <View style={styles.loadingStyle}>
          <ActivityIndicator size='large' color={Utils.appRed} />
        </View>
      )}

      <FlatList
        data={data}
        renderItem={renderItem}
        keyExtractor={(_, index) => index.toString()}
        ItemSeparatorComponent={() => <View style={styles.divider} />}
        ListHeaderComponent={() => (
          <View style={styles.headerContainer}>
            <Text style={styles.headerTitle}>Market News</Text>
            <TouchableOpacity
              style={styles.bellIconContainer}
              onPress={() => setModalVisible(true)}
            >
              {bellIcon}
            </TouchableOpacity>
          </View>
        )}
        ListEmptyComponent={() => (
          <View style={{ marginTop: 50, alignItems: 'center' }}>
            <Text style={{ fontSize: 16, fontWeight: '600' }}>
              No data available
            </Text>
          </View>
        )}
      />

      {/* Newsletter Modal */}
      <Modal
        visible={modalVisible}
        animationType='slide'
        transparent
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Subscribe To News</Text>
            <TextInput
              value={emailAddress}
              onChangeText={setEmailAddress}
              placeholder='Email Address'
              placeholderTextColor='#999'
              style={styles.textInput}
              keyboardType='email-address'
              autoCapitalize='none'
            />
            <Text style={styles.modalText}>
              Get instant updates on market performance
            </Text>
            <TouchableOpacity
              style={[styles.subscribeButton, { opacity: isLoading ? 0.6 : 1 }]}
              onPress={sendOtp}
              disabled={isLoading}
            >
              {isLoading ? (
                <ActivityIndicator color='#fff' />
              ) : (
                <Text style={styles.subscribeText}>Send OTP</Text>
              )}
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.subscribeButton,
                { backgroundColor: '#ccc', marginTop: 12 }
              ]}
              onPress={() => setModalVisible(false)}
            >
              <Text style={[styles.subscribeText, { color: '#000' }]}>
                Cancel
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  flatListItemContainer: { marginHorizontal: 16, marginTop: 8 },
  itemDetailsContainer: { flexDirection: 'row', marginVertical: 8 },
  titleText: { fontSize: 16, fontWeight: '500', color: '#2D2F35' },
  sourceText: { fontSize: 12, color: '#75777B', marginRight: 2 },
  sourceTime: { fontSize: 12, color: '#75777B' },
  divider: {
    height: 0.5,
    backgroundColor: '#EAEBEB',
    width: '95%',
    alignSelf: 'center'
  },

  headerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#fff'
  },
  headerTitle: { fontSize: 18, fontWeight: 'bold' },
  bellIconContainer: {
    backgroundColor: '#c41328',
    padding: 8,
    borderRadius: 6
  },

  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center'
  },
  modalContent: {
    width: '85%',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 24,
    alignItems: 'center'
  },
  modalTitle: { fontSize: 18, fontWeight: 'bold' },
  textInput: {
    width: '100%',
    borderWidth: 1,
    borderColor: '#E0E2EB',
    borderRadius: 8,
    padding: 16,
    marginTop: 12
  },
  modalText: { marginTop: 12, textAlign: 'center', color: '#75777B' },
  subscribeButton: {
    backgroundColor: '#c41328',
    width: '100%',
    padding: 12,
    borderRadius: 6,
    marginTop: 24,
    alignItems: 'center'
  },
  subscribeText: {
    color: '#fff',
    fontWeight: 'bold',
    textTransform: 'uppercase'
  },

  loadingStyle: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center'
  }
})

export default MarketNews
