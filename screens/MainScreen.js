import { StyleSheet, Text, View, Image, TextInput, ScrollView, FlatList, ToastAndroid, TouchableOpacity, KeyboardAvoidingView, TouchableWithoutFeedback, Modal, ImageBackground } from 'react-native'
import React, { useEffect, useState } from 'react'
import LinearGradient from 'react-native-linear-gradient';
import ProductCard from '../common/ProductCard';
import { products } from './ProductData';
import ScrollScreen from './ScrollScreen';
import { useNavigation } from '@react-navigation/native';
import { connect } from 'react-redux';
import { bindActionCreators } from 'redux';
import { reload, fetchShopData } from '../redux/actions';
import ShopCard from '../common/ShopCard';
import Spinner from 'react-native-loading-spinner-overlay';

const MainScreen = (props) => {
    const [product, setProduct] = useState([]);
    const [scrollScreen, setScrollScreen] = useState(null);
    const [selectedCategory, setSelectedCategory] = useState(1);
    const [modalVisible, setModalVisible] = useState(false);
    const [txtProfile, setTxtProfile] = useState('default');
    const navigation = useNavigation();

    useEffect(() => {
        props.reload();

    }, [])


    useEffect(() => {
        // setModalVisible(false)                                  
        // console.log('products', products);
        // setProduct(products.data)

        // console.log('props.allShopsData: ', props.allShopsData);
        console.log('props.allProductsData: ', props.allProductsData);
        console.log(props.allProductsShopsData);
        if (selectedCategory == 1) {
            setProduct(props.allProductsShopsData)

        } else if (selectedCategory == 2) {
            setProduct(props.allShopsData)

        } else {
            setProduct(props.allProductsData)

        }

    }, [props.allProductsShopsData, selectedCategory])

    useEffect(() => {
        console.log('props.currentUsers: ', props.currentUsers);
        setTxtProfile(props.currentUsers.userName);

    }, [props.currentUsers])


    // function scrollScreen(products) {
    //     ToastAndroid.show('A pikachu appeared nearby !', ToastAndroid.SHORT);
    //     <ScrollScreen item={products}/>
    // }


    return (

        // <KeyboardAvoidingView behavior="padding" style={{ flex: 1, backgroundColor: 'red'}}>
        <View style={{ flex: 1, backgroundColor: '#fff' }}>
            <View style={{ height: '37%', backgroundColor: 'red' }}>
                <LinearGradient start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} colors={['#ADD4BF', '#569A75']} style={styles.linearGradient}>



                    <View style={{}}>
                        <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 20}}>
                            <View>
                                <Text style={{ fontSize: 29, fontWeight: '700', color: '#fff', marginTop: 10, 
                                // marginLeft: 20 
                                }}>Dukan</Text>
                                <Text style={{ fontSize: 20, color: '#fff', 
                                // marginLeft: 35 
                                
                                }}>Get shops in you hand.</Text>
                            </View>

                            <TouchableOpacity style={{ marginTop: 20, 
                                // marginLeft: 25 
                                }} onPress={() => setModalVisible(true)}>
                                {
                                    props.shopData.shopImage ?
                                        <Image source={{ uri: props.shopData.shopImage } /*require('../assets/images/profile.png')*/} style={{ width: 55, height: 55, 
                                            // marginLeft: 25, 
                                            borderRadius: 55 / 2 }} />
                                        :
                                        <View style={{
                                            width: 55,
                                            height: 55,
                                            borderRadius: 55 / 2,
                                            backgroundColor: '#EFEEEE',
                                            // marginLeft: 25,
                                            alignItems: 'center',
                                            justifyContent: 'center'
                                        }}>
                                            {/* <Text style={{ fontSize: 25, fontWeight: '400', color: '#C7C7C7' }}>{(txtProfile.charAt(0) + txtProfile.charAt(1)).toLowerCase()}</Text> */}
                                        </View>

                                }

                            </TouchableOpacity>

                        </View>



                        <Text style={{ fontSize: 20, color: '#fff', 
                        marginLeft: 20, 
                        marginTop: 35 
                        }}>Search shops and products</Text>
                        <View style={{
                            flexDirection: 'row', alignItems: 'center', paddingHorizontal: 20, backgroundColor: '#fff', borderRadius: 8,
                            height: 50,
                            width: '87%',
                            marginTop: 15,
                            marginLeft: 20
                        }}>

                            <Image source={require('../assets/images/search.png')} style={{ width: 20, height: 20, }} />

                            <TextInput
                                style={{
                                    color: '#8E8E8E',
                                    width: '80%',
                                    marginLeft: 20
                                }}
                                placeholder="Search"
                                onChangeText={(search) => queryUsersByUsername(search)} onPressIn={() => { navigation.navigate('SearchScreen') }} />

                        </View>
                    </View>

                </LinearGradient>

            </View>
            <View style={{ width: '100%', height: 60, elevation: 10, backgroundColor: '#fff', justifyContent: "flex-end" }}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 25, marginBottom: 15 }}>
                    <TouchableOpacity style={{}} onPress={() => setSelectedCategory(1)}>
                        <Text style={{ fontSize: 22, fontWeight: '600', color: selectedCategory == 1 ? '#569A75' : '#000', }}>Both</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={{}} onPress={() => setSelectedCategory(2)}>
                        <Text style={{ fontSize: 22, fontWeight: '600', color: selectedCategory == 2 ? '#569A75' : '#000', }}>Shops</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={{}} onPress={() => setSelectedCategory(3)}>
                        <Text style={{ fontSize: 22, fontWeight: '600', color: selectedCategory == 3 ? '#569A75' : '#000', }}>Products</Text>
                    </TouchableOpacity>
                </View>

                <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 25, alignItems: 'flex-end', }}>
                    <View style={{ borderColor: selectedCategory == 1 ? '#569A75' : '#fff', borderWidth: 2, width: '20%', }}></View>
                    <View style={{ borderColor: selectedCategory == 2 ? '#569A75' : '#fff', borderWidth: 2, width: '25%', }}></View>
                    <View style={{ borderColor: selectedCategory == 3 ? '#569A75' : '#fff', borderWidth: 2, width: '25%', }}></View>
                </View>
            </View>
            {/* {
                
                product ? */}


            <FlatList onScrollBeginDrag={() => { navigation.navigate('ScrollScreen', { product }) }} data={product} renderItem={({ item, index }) => {
                console.log('item: ', item.itemType);
                return (
                    <View>
                        {
                            item.itemType == 'Product' ?

                                <ProductCard image={item.productImage} name={item.productName} price={item.productPrice} />
                                :
                                <ShopCard image={item.shopImage} name={item.shopName} />
                        }
                    </View>
                )
            }} />

            {/* :
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                <TouchableOpacity style={{ borderRadius: 10, paddingHorizontal: 15, paddingVertical: 10, borderWidth: 1, borderColor: '#569A75', width: '70%', justifyContent: 'center', alignItems: 'center',}} onPress={() => { setModalVisible(true)}}>
                    <Text style={{ fontSize: 16, fontWeight: '500', color: '#000' }}>Add Customer/Shopkeeper Profile</Text>
                </TouchableOpacity>
            </View>

            } */}
            <Modal
                animationType="slide"
                transparent={true}
                visible={modalVisible}
                onRequestClose={() => {
                    Alert.alert('Modal has been closed.');
                    setModalVisible(!modalVisible);
                }}>
                <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', }}>

                    <View style={{ width: '80%', height: '40%', backgroundColor: '#fff', borderRadius: 20, borderWidth: 2, borderColor: '#569A75' }}>

                        <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 10, marginTop: 10 }}>
                            <Text style={{ color: '#000', fontSize: 24, fontWeight: '500' }}>Identity</Text>

                            <TouchableOpacity style={{}} onPress={() => setModalVisible(false)}>
                                <Image source={require('../assets/images/cancel.png')} style={{ width: 28, height: 28 }} />
                            </TouchableOpacity>
                        </View>

                        <View style={{ flex: 1, justifyContent: 'center', }}>

                            <Text style={{ marginTop: 10, color: '#C6C6C6', fontSize: 20, alignSelf: 'center' }}>Are you customer or</Text>
                            <Text style={{ color: '#C6C6C6', fontSize: 20, alignSelf: 'center' }}>shopkeeper?</Text>

                            <View style={{ flexDirection: 'row', justifyContent: 'space-evenly', }}>
                                <View style={{ alignItems: 'center' }}>
                                    <Text style={{ marginTop: 20, color: '#569A75', fontSize: 20, marginBottom: 15 }}>Customer</Text>
                                    <TouchableOpacity onPress={() => {
                                        setModalVisible(false);
                                        navigation.navigate('CustomerProfile');
                                    }}>
                                        <Image source={require('../assets/images/profile.png')} />
                                    </TouchableOpacity>
                                </View>

                                <View style={{ alignItems: 'center' }}>
                                    <Text style={{ marginTop: 20, color: '#569A75', fontSize: 20, marginBottom: 15 }}>Shopkeeper</Text>
                                    <TouchableOpacity onPress={() => {
                                        setModalVisible(false);
                                        navigation.navigate('ShopkeeperProfile', { shopData: props.shopData })
                                    }}>
                                        <Image source={require('../assets/images/shopkeeper.png')} />
                                    </TouchableOpacity>
                                </View>


                            </View>
                        </View>

                    </View>

                </View>
            </Modal>
            {
                product.length == 0 ? <Spinner
                    visible={true}
                    textContent={'Loading...'}
                    textStyle={{ color: '#569A75' }}
                />

                    :
                    null
            }

        </View>

        // </KeyboardAvoidingView>
    )
}
const mapStateToProps = (store) => ({
    currentUserShKpData: store.UsersReducer.currentUserShKpData,
    allProductsShopsData: store.ProductShopReducer.allProductsShopsData,
    shopData: store.ProductShopReducer.shopData,
    allProductsData: store.ProductShopReducer.allProductsData,
    allShopsData: store.ProductShopReducer.allShopsData,
    currentUsers: store.UsersReducer.currentUsers,

})

const mapDispatchProps = (dispatch) => bindActionCreators({ reload, fetchShopData }, dispatch);

export default connect(mapStateToProps, mapDispatchProps)(MainScreen);

var styles = StyleSheet.create({
    linearGradient: {
        flex: 1,
        paddingLeft: 15,
        paddingRight: 15,
        borderRadius: 5
    },
    buttonText: {
        fontSize: 18,
        fontFamily: 'Gill Sans',
        textAlign: 'center',
        margin: 10,
        color: '#ffffff',
        backgroundColor: 'transparent',
    },
});

