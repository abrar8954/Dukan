import { StyleSheet, Text, View, Image } from 'react-native'
import React from 'react'
import CommonBtn from '../../common/CommonBtn'
import { useNavigation } from '@react-navigation/native'

const OnboardingA = () => {
    const navigation = useNavigation();
    return (
        <View style={{ flex: 1, alignItems: 'center', backgroundColor: '#569A75' }}>
            <Image source={require('../../assets/images/dealbwshkpcu.png')} style={{
                width: '100%',
                height: 300,
                // borderRadius: 300 / 2,
                backgroundColor: '#EFEEEE',
                alignSelf: 'center',
                // marginTop: 20,
            }} />
            <Text style={{ marginTop: 32, color: '#fff', fontSize: 20, marginHorizontal: 20, fontWeight: '500' }}>We can do order in local shops and also get delivery if avaialable in that shop.</Text>
            
            <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 32, marginBottom: 55 }}>
                <View style={{ backgroundColor: '#fff', width: 15, height: 10, borderRadius: 10 }}/>
                <View style={{ backgroundColor: '#fff', width: 10, height: 10, borderRadius: 10/2, marginLeft: 3 }}/>
            </View>
            <CommonBtn title={'Next'} bgcolor={'#fff'} textcolor={'#569A75'} onPress={() => navigation.navigate('OnboardingB')} />
        </View>
    )
}

export default OnboardingA

const styles = StyleSheet.create({})