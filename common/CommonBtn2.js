import { StyleSheet, Text, View, Image, TouchableOpacity } from 'react-native'
import React from 'react'

const CommonBtn2 = ({ source, text, onPress }) => {
  return (

    <TouchableOpacity style={styles.btn1} onPress={() => onPress()}>
      <View style={styles.btnsInnerContainer}>
        <Image source={source} style={styles.btnsContainerImg1} />
        <Text style={styles.txtBtn}>{text}</Text>
      </View>

      <Image source={require('../assets/images/forward.png')} style={styles.btnsContainerImg2} />

    </TouchableOpacity>

  )
}

export default CommonBtn2

const styles = StyleSheet.create({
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
  txtBtn: {
    alignSelf: 'center',
    color: '#000',
    fontSize: 20,
    marginLeft: 15
  },
})