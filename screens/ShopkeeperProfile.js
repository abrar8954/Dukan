import { StyleSheet, Text, View, Image, TouchableOpacity, ScrollView } from 'react-native'
import React, { useEffect } from 'react'
import CommonBtn2 from '../common/CommonBtn2'
import { useNavigation, useRoute } from '@react-navigation/native'
import auth from '@react-native-firebase/auth';

const ShopkeeperProfile = () => {
  const navigation = useNavigation();
  const route = useRoute();

  useEffect(() => {
    console.log('route: ', route);
  }, [])

  const signOut = () => {
    auth()
      .signOut()
      .then(() => {
        console.log('User signed out!');
        navigation.navigate('SignIn');
      });
  }

  return (
    <View style={styles.mainContainer}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Image source={require('../assets/images/back.png')} style={styles.headerImage} />
        </TouchableOpacity>
        <View style={{ flex: 1 }}>
          <Text style={styles.headerText}>Shopkeeper Profile</Text>
        </View>

      </View>

      <View style={styles.editAccMainContainer}>
        <View style={styles.editAccInnerContainer}>
          <Image source={{ uri: route.params.shopData.shopImage } /*require('../assets/images/Refrigerator.jpg')*/} style={styles.editAccInnerContainerImg} />
          <Text style={styles.editAccInnerContainerTxt}>{route.params.shopData.shopName}</Text>
        </View>
        <TouchableOpacity style={styles.editAccBtn} onPress={() => navigation.navigate('EditAccountShKp')}>
          <Text style={[styles.headerText, styles.editAccBtnTxt]}>Edit Account</Text>
        </TouchableOpacity>
      </View>


      <ScrollView style={{
        backgroundColor: '#EFEEEE',
        flex: 1,
        marginTop: 20,
      }}>

        <View style={styles.btnsMainContainer}>
          <CommonBtn2 source={require('../assets/images/orders.png')} text={"My Products"} onPress={() => navigation.navigate('MyProducts')} />
          <CommonBtn2 source={require('../assets/images/bank.png')} text={"My Orders"} />
          <CommonBtn2 source={require('../assets/images/bank.png')} text={"Bank Inforrmation"} />
          <CommonBtn2 source={require('../assets/images/settings.png')} text={"Setting"} />
          <CommonBtn2 source={require('../assets/images/logout.png')} text={"Logout"} onPress={() => signOut()} />
        </View>
      </ScrollView>

    </View>
  )
}



const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
  },
  header: {
    height: 65,
    backgroundColor: '#EFEEEE',
    borderRadius: 10,
    width: '90%',
    alignSelf: 'center',
    marginTop: 10,
    flexDirection: 'row',
    paddingLeft: 15,
    alignItems: 'center'
  },
  headerImage: {
    width: 26,
    height: 26
  },
  headerText: {
    alignSelf: 'center',
    color: '#000',
    fontSize: 25,
  },
  editAccMainContainer: {
    width: '90%',
    height: 200,
    backgroundColor: '#EFEEEE',
    alignSelf: 'center',
    marginTop: 20,
    justifyContent: 'space-between'
  },
  editAccInnerContainer: {
    flexDirection: 'row',
    marginTop: 30,
    marginLeft: 20
  },
  editAccInnerContainerImg: {
    width: 70,
    height: 70
  },
  editAccInnerContainerTxt: {
    marginLeft: 15,
    alignSelf: 'center',
    color: '#000',
    fontSize: 20,
  },
  editAccBtn: {
    width: '90%',
    padding: 15,
    backgroundColor: '#569A75',
    marginBottom: 16,
    alignSelf: 'center'
  },
  editAccBtnTxt: {
    color: '#fff',
    fontSize: 18
  },
  btnsMainContainer: {
    // backgroundColor: '#EFEEEE',
    flex: 1,
    // marginTop: 20,
    alignItems: 'center'
  },
  btn1: {
    borderBottomWidth: 1,
    width: '90%',
    flexDirection: 'row',
    height: 70,
    alignItems: 'center',
    justifyContent: 'space-between',
    borderColor: '#B6B6B6'
  },
  btnsContainerImg1: {
    width: 30,
    height: 30
  },
  btnsContainerImg2: {
    width: 20,
    height: 20,
    tintColor: '#B6B6B6',
    marginRight: 10
  },
  btnsInnerContainer: {
    flexDirection: 'row',

  },


})



export default (ShopkeeperProfile);