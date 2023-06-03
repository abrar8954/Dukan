import { StyleSheet, Text, TouchableOpacity, View, Image, ToastAndroid } from 'react-native'
import React, { useState, useEffect } from 'react'
import CommonInput from '../common/CommonInput'
import CommonBtn from '../common/CommonBtn';
import { useNavigation } from '@react-navigation/native';
import auth from '@react-native-firebase/auth';
import firestore from '@react-native-firebase/firestore';
import MainScreen from './MainScreen';
import Spinner from 'react-native-loading-spinner-overlay';

const SignUp = () => {
  const [value, setValue] = useState(null);
  const navigation = useNavigation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [userName, setUserName] = useState('');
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
  };

  function onRegister() {
    setVisibleLoad(true);
    auth().createUserWithEmailAndPassword(email, password)
      .then(() => {
        setVisibleLoad(false);
        // setCurrentUserId(auth().currentUser.uid);
        firestore().collection("users")
          .doc(auth().currentUser.uid)
          .set({
            email,
            userName,
            password,

          }).then(
            () => {
              navigation.navigate('MainScreen')
              console.log('Created Account Successful!');
            })
      })
      .catch((e) => {
        ToastAndroid.show('Something went wrong...', ToastAndroid.LONG);
        console.log('Error in Authentication Singnup Screen', e);

      })
  }

  if (!user) {
    return (
      <View style={{ flex: 1, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center' }}>
        <Text style={{ marginTop: 40, color: '#569A75', fontSize: 35, fontFamily: 'BernardMTCondensed', }}>Dukan</Text>

        <View style={{ marginTop: 30, }} />

        <Text style={{ color: '#569A75', fontSize: 25, fontWeight: '500', alignSelf: 'flex-start', marginLeft: 20, marginBottom: 10 }}>SignUp</Text>
        <CommonInput placeholder={'UserName'} leftIcon={require('../assets/images/email.png')} value={userName} onChangeText={(txt) => { setUserName(txt) }} />
        <CommonInput placeholder={'Email'} leftIcon={require('../assets/images/email.png')} value={email} onChangeText={(txt) => { setEmail(txt) }} />
        <CommonInput placeholder={'Password'} leftIcon={require('../assets/images/lock.png')} value={password} onChangeText={(txt) => { setPassword(txt) }} keyboardType={'visible-password'} />
        <CommonBtn title={'Continue'} bgcolor={'#569A75'} textcolor={'#fff'} onPress={() => onRegister()} />

        <TouchableOpacity style={{ marginTop: 20 }} onPress={() => navigation.navigate('SignIn')}>
          <Text style={{ color: '#A0A0A0', fontSize: 18, }}>SignIn!</Text>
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
  );

}


const styles = StyleSheet.create({});
export default SignUp;