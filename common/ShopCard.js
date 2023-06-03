import { StyleSheet, Text, View, ImageBackground, TouchableOpacity, Image } from 'react-native'
import React from 'react'

const ShopCard = ({ image, name, }) => {
    return (
        <View style={{ width: '90%', height: 200, borderRadius: 10, elevation: 5, backgroundColor: '#fff', marginBottom: 10, marginLeft: 20, marginTop: 20, }}>
            <ImageBackground source={{ uri: image }} style={{ width: '100%', height: '100%', borderRadius: 10, overflow: 'hidden' }} >
                <View style={{ flex: 1, justifyContent: 'space-between', paddingHorizontal: 15, }}>
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', }}>
                        <View style={{ flexDirection: 'row', marginTop: 15 }}>
                            <Image source={require('../assets/images/shop.png')} style={{ width: 36, height: 36, }} />
                            <Text style={{ fontSize: 22, fontWeight: '800', color: '#fff', marginLeft: 10 }}> {name} </Text>
                        </View>

                        <TouchableOpacity style={{ elevation: 5, justifyContent: 'center', alignItems: 'center', }} onPress={() => { }}>
                            <Image source={require('../assets/images/shClose.png')} style={{ width: 90, height: 120, }} />
                        </TouchableOpacity>
                    </View>

                </View>

            </ImageBackground>
        </View>
    )
}

export default ShopCard

const styles = StyleSheet.create({})