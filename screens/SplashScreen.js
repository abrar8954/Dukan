import { StyleSheet, Text, View, Image } from 'react-native'
import React from 'react'
import { MotiView } from 'moti'
// import { MotiView } from '@motify/components'

const SplashScreen = () => {

    return (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#569A75' }}>
            
            <Text style={{ fontSize: 45, /*fontWeight: 'bold',*/ color: '#fff', fontFamily: 'BernardMTCondensed' }}>Dukan</Text>
        </View>
    )
}

export default SplashScreen
