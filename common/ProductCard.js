import { StyleSheet, Text, View, Image, TouchableOpacity, ImageBackground,  } from 'react-native'
import React from 'react'

const ProductCard = ({image, name, price, status }) => {
    return (
        <View style={{ width: '90%', height: 200, borderRadius: 10, elevation: 5, backgroundColor: '#fff', marginBottom: 10, marginLeft: 20, marginTop: 20, }}>
            <ImageBackground source={{uri: image}} style={{ width: '100%', height: '100%', borderRadius: 10, overflow: 'hidden' }} >
                <View style={{flex: 1, justifyContent: 'space-between', padding: 15}}>
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between',  }}>
                        <Text style={{ fontSize: 22, fontWeight: '800', color: '#fff' }}> {name} </Text>
                        <TouchableOpacity style={{ width: 40, height: 40, elevation: 5, justifyContent: 'center', alignItems: 'center' }} onPress={() => { }}>
                            <Image source={require('../assets/images/heartW.png')} style={{ width: 30, height: 30, }} />
                        </TouchableOpacity>
                    </View>

                    <View style={{ flexDirection: 'row',  justifyContent: 'space-between', marginBottom: 4 }}>
                        <Text style={{ fontSize: 22, fontWeight: '800', color: '#fff' }}>{price}</Text>
                        <TouchableOpacity style={{ borderRadius: 10, paddingHorizontal: 15, paddingVertical: 10, backgroundColor: '#569A75' }} onPress={() => { }}>
                            <Text style={{ fontSize: 16, fontWeight: '500', color: '#fff' }}>Buy</Text>
                        </TouchableOpacity>
                    </View>
                </View>

            </ImageBackground>
        </View>
    )
}

export default ProductCard

const styles = StyleSheet.create({})