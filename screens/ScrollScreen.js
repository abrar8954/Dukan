import { StyleSheet, Text, View, FlatList, Image, TouchableOpacity } from 'react-native'
import React from 'react'
import ProductCard from '../common/ProductCard'
import { useNavigation } from '@react-navigation/native'
import ShopCard from '../common/ShopCard'


const ScrollScreen = ({ route }) => {
    const data = route.params.product;
    const navigation = useNavigation();
    return (
        <View style={{ flex: 1, backgroundColor: '#fff' }}>
            <TouchableOpacity onPress={() => navigation.goBack()}>
                <Image source={require('../assets/images/back.png')} style={{ width: 30, height: 30, marginTop: 10, marginLeft: 10 }} />
            </TouchableOpacity>

            <FlatList data={data} renderItem={({ item, index }) => {
                return (
                    <View>
                        {
                            item.itemType == 'Product' ?

                                <ProductCard image={item.productImage} name={item.productName} /*price={item.productPrice}*/ />
                                :
                                <ShopCard image={item.shopImage} name={item.shopName} />
                        }
                    </View>
                )
            }} />
        </View>
    )
}

export default ScrollScreen

const styles = StyleSheet.create({})