import { StyleSheet, Text, TouchableOpacity, View, Image } from 'react-native'
import React, { useState, useEffect } from 'react'
import CommonInput from '../common/CommonInput'
import CommonBtn from '../common/CommonBtn';
import { useNavigation } from '@react-navigation/native';
import auth from '@react-native-firebase/auth';
import MainScreen from './MainScreen';
import Spinner from 'react-native-loading-spinner-overlay';

const SignIn = () => {
  const [value, setValue] = useState(null);
  const navigation = useNavigation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [user, setUser] = useState('');
  const [initializing, setInitializing] = useState(true);
  const [visibleLoad, setVisibleLoad] = useState(false);

  useEffect(() => {

    const subscriber = auth().onAuthStateChanged(onAuthStateChanged);
    return subscriber; // unsubscribe on unmount
  }, []);

  function onAuthStateChanged(user) {
    setUser(user);
    if (initializing) setInitializing(false);
  }

  function signIn() {
    setVisibleLoad(true);
    auth().signInWithEmailAndPassword(email, password)
      .then((userCredentials) => {
        setVisibleLoad(false);
        const user = userCredentials.user;
        console.log('Signed In with:', user.email);
        navigation.navigate('MainScreen');
      })
      .catch((err) => {
        console.warn("Something went wrong", err);
      })
  }

  if (!user) {
    return (
      <View style={{ flex: 1, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center' }}>
        <Text style={{ marginTop: 40, color: '#569A75', fontSize: 35, fontFamily: 'BernardMTCondensed', }}>Dukan</Text>

        <View style={{ marginTop: 30, }} />

        <Text style={{ color: '#569A75', fontSize: 25, fontWeight: '500', alignSelf: 'flex-start', marginLeft: 20, marginBottom: 10 }}>SignIn</Text>
        <CommonInput placeholder={'Enter Email'} leftIcon={require('../assets/images/email.png')} value={email} onChangeText={(txt) => { setEmail(txt) }} />
        <CommonInput placeholder={'Enter Password'} leftIcon={require('../assets/images/lock.png')} value={password} onChangeText={(txt) => { setPassword(txt) }} keyboardType={'visible-password'} />
        <CommonBtn title={'Continue'} bgcolor={'#569A75'} textcolor={'#fff'} onPress={() => /*navigation.navigate('MainScreen')*/ signIn()} />

        <TouchableOpacity style={{ marginTop: 20 }} onPress={() => navigation.navigate('SignUp')}>
          <Text style={{ color: '#A0A0A0', fontSize: 18, }}>Create account!</Text>
        </TouchableOpacity>

        <Spinner
          visible={visibleLoad}
          textContent={'Loading...'}
          textStyle={{ color: '#569A75' }}
        />


      </View>
    )
  }

  return (
    <MainScreen />
  )

}


const styles = StyleSheet.create({})


export default (SignIn);