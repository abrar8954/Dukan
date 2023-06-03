import { StyleSheet, Text, View, Image, TextInput, KeyboardAvoidingView, ScrollView, TouchableOpacity, TouchableWithoutFeedback, Pressable, FlatList, Modal } from 'react-native'
import React, { useState, useEffect } from 'react'
import { CountryPicker } from "react-native-country-codes-picker";
import { Dropdown } from 'react-native-element-dropdown';
import { jsonShopType } from '../jsonfiles/shopType';
import { useNavigation } from '@react-navigation/native';
import { connect } from 'react-redux'
import firestore from '@react-native-firebase/firestore';
import auth from '@react-native-firebase/auth';
import storage from '@react-native-firebase/storage';
import CommonBtn from '../common/CommonBtn';
import database from '@react-native-firebase/database';
import { bindActionCreators } from 'redux';
import { fetchProductsData, fetchShopData } from '../redux/actions';
import { launchCamera, launchImageLibrary } from 'react-native-image-picker';


const EditAccount = (props) => {
    const [show, setShow] = useState(false);
    const [countryCode, setCountryCode] = useState('');
    // const [value, setValue] = useState(null);
    const [isFocus, setIsFocus] = useState(false);
    const [productData, setProductData] = useState(null);
    const [shopImage, setShopImage] = useState('');
    // const [urlImage, setUrlImage] = useState('');
    // const [urlImagePr, setUrlImagePr] = useState('');
    const [userName, setUserName] = useState('');
    const [phone, setPhone] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [cnic, setCnic] = useState('');
    const [shopName, setShopName] = useState('');
    const [shopType, setShopType] = useState('');
    const [shopAddress, setShopAddress] = useState('');
    const [productImage, setProductImage] = useState('');
    const [productName, setProductName] = useState('');
    const [productPrice, setProductPrice] = useState('');
    const [productDesc, setProdDesc] = useState('');
    const [reloadProductData, setReloadProductData] = useState(false);
    const navigation = useNavigation();
    const [modalVisible, setModalVisible] = useState(false);
    const [selectCamGal, setSelectCamGal] = useState('Shop');

    useEffect(() => {
        // console.log('reloadProductData: ', reloadProductData);

        props.fetchProductsData();
        // console.log('reloadProductData: ', reloadProductData);


        // setShopName(props.shopData.shopName);
        // setShopType(props.shopData.shopType);
        // setShopAddress(props.shopData.shopAddress);
        console.log('props.productsData: ', props.productsData);
        setProductData(props.productsData);

    }, [/*reloadProductData*/, props.productsData]);

    useEffect(() => {
        
        props.fetchShopData();

    }, [props.shopData]);



    useEffect(() => {
        console.log('props.shopData.shopImage: ', props.shopData.shopImage);

        console.log('props.currentUserShKpData: ', props.currentUserShKpData);

        if (props.currentUserShKpData) {

            setEmail(props.currentUserShKpData.email);
            setPassword(props.currentUserShKpData.password);
            setUserName(props.currentUserShKpData.userName);
            setPhone(props.currentUserShKpData.phone);
            setCnic(props.currentUserShKpData.cnic);
        }
        // setUrlImage(props.shopData.shopImage);
        // console.log('urlImage: ', urlImage);
    }, [])




    let uploadPersonalShKpInf = () => {

        firestore().collection("usersShopkeepers")
            .doc(auth().currentUser.uid)
            .set({
                userName,
                phone: (countryCode + phone),
                email,
                password,
                cnic

            }).then(
                () => {

                    console.log('upload PersonalInf Successful!');
                })

        firestore().collection("users")
            .doc(auth().currentUser.uid)
            .set({
                email,
                userName,
                password,

            }).then(
                () => {
                
                    console.log('Upload Users data Successful!');
                })
    }


    let uploadShopData = () => {
        const shopId = database().ref('/shopData').push().key;

        const reference = storage().ref(`/images/shopImages/${shopId}`).putFile(shopImage).then(async () => {
            console.log('Uploaded..');

            await storage().ref(`/images/shopImages/${shopId}`).getDownloadURL().then((url) => {
                // setUrlImageSh(url);
                console.log('urlImgSh', url);

                firestore().collection("shopData")
                    .doc(auth().currentUser.uid)
                    .set({
                        shopName,
                        shopType,
                        shopAddress,
                        shopImage: url,

                    }).then(
                        () => {
                            console.log('Upload shopData Successful!');
                        })

                firestore().collection("allProductsShops")
                    .doc(shopId)
                    .set({
                        shopName,
                        shopType,
                        shopAddress,
                        shopImage: url,
                        authId: auth().currentUser.uid,
                        itemType: 'Shop'

                    }).then(
                        () => {
                            console.log('Upload allProductsShops Data Successful!');

                        })

            }).catch((err) => {
                console.log('error: ', err);
            });


        }).catch((err) => {
            console.log(err);
        });




    }

    let uploadProducts = () => {

        const prodId = database().ref('/products').push().key;
        console.log('Auto generated key: ', prodId);
        // // console.log('productPrice: ', productPrice);
        // console.log('Images Uploaded: ', productImage);


        const reference = storage().ref(`/images/productImages/${prodId}`).putFile(productImage).then(async () => {
            console.log('Uploaded..');
            await storage().ref(`/images/productImages/${prodId}`).getDownloadURL().then((url) => {
                // setUrlImagePr(url);
                console.log('urlImgPr', url);
                firestore().collection("products")
                    .doc(auth().currentUser.uid)
                    .collection("current_user_products")
                    .doc(prodId)
                    .set({
                        productImage: url,
                        productName,
                        productPrice,
                        productDesc,
                        productId: prodId,

                    }).then(
                        () => {
                            console.log('Upload products Data Successful!');
                            // setReloadProductData(!reloadProductData);
                        })

                firestore().collection("allProductsShops")
                    .doc(prodId)
                    .set({
                        productImage: url,
                        productName,
                        productPrice,
                        productDesc,
                        productId: prodId,
                        itemType: 'Product'
                    }).then(
                        () => {
                            console.log('Upload allProductsShops Data Successful!');

                        })

            });

        }).catch((err) => {
            console.log(err);
        });



        // const url = storage().ref(`/images/img1`).getDownloadURL();
        // console.log('url', url);
        // setUrlImage(url);
        // console.log('urlImg', urlImage._j);


    }

    const camera = async () => {
        const result = await launchCamera({ mediaType: 'photo' });
        const image = result.assets.map(img => {
            return img.uri;
        })
        console.log('image: ', image);
        console.log('image: ', image[0]);

        if (selectCamGal == 'Shop') {
            setShopImage(image[0]);
        }
        setProductImage(image[0]);
    }

    const gallery = async () => {
        const result = await launchImageLibrary({ mediaType: 'photo' });
        const image = result.assets.map(img => {
            return img.uri;
        })
        console.log('imageGallery: ', image);
        console.log('result: ', result);
        console.log('imageGalleryimage[0]: ', image[0]);

        if (selectCamGal == 'Shop') {
            setShopImage(image[0]);
        }
        setProductImage(image[0]);
    }

    return (
        <KeyboardAvoidingView style={styles.mainContainer}>
            <ScrollView showsVerticalScrollIndicator={false}>
                <View style={{ flexDirection: 'row' }}>
                    <TouchableOpacity onPress={() => navigation.goBack()}>
                        <Image source={require('../assets/images/back.png')} style={styles.headerImage} />
                    </TouchableOpacity>
                    <View style={{ width: '76%' }}>
                        <Text style={{
                            fontSize: 20,
                            marginLeft: 20,
                            fontWeight: '500',
                            marginTop: 20,
                            color: '#569A75',
                            alignSelf: 'center',

                        }}>Hi,    
                        
                        <Text style={{
                            fontSize: 20,
                            marginLeft: 20,
                            fontWeight: '500',
                            marginTop: 20,
                            color: '#569A75',
                            alignSelf: 'center',

                        }}> {userName}!</Text></Text>
                    </View>

                </View>
                <View style={{ width: 120, alignSelf: 'center'}}>
                    {
                        props.shopData.shopImage != '' ?

                            <Image source={{ uri: props.shopData.shopImage }} style={styles.imageCircular} />
                            :
                            <View style={{
                                width: 120,
                                height: 120,
                                borderRadius: 120 / 2,
                                backgroundColor: '#EFEEEE',
                                // alignSelf: 'center',
                                marginTop: 20,
                                justifyContent: 'center',
                                alignItems: 'center'
                            }}>
                                <Text style={{ fontSize: 50, fontWeight: '400', color: '#fff' }}>{(shopName.charAt(0) + shopName.charAt(1)).toLowerCase()}</Text>
                            </View>
                    }

                    <TouchableOpacity onPress={() => {
                        setSelectCamGal('Shop');
                        setModalVisible(true);

                    }}>
                        <Image source={require('../assets/images/photo.png')} style={{ width: 38, height: 38, position: 'absolute', bottom: 5, right: 5 }} />
                    </TouchableOpacity>
                </View>


                <View style={styles.innerContainer}>
                    <Text style={styles.txtInfo}>Information</Text>
                    <Text style={styles.txtPeInfo}>Personal Information</Text>
                    <View style={{ marginTop: 10 }} />
                    <View style={styles.namPhContainer}>
                        <View style={{ flex: 1, }}>
                            <Text style={styles.namPhContainerTxt}>Username</Text>
                            <TextInput placeholder={'abrar12'} style={styles.namPhContainerTxtInput} value={userName} onChangeText={(txt) => { setUserName(txt) }} />
                        </View>

                        <View style={{ flex: 1.30, }}>
                            <Text style={styles.namPhContainerTxt}>Phone</Text>
                            <View style={styles.phInnerContainer} >

                                <Pressable style={styles.prebleCoutCode} onPress={() => { setShow(true) }}>
                                    {
                                        countryCode ? <Text style={{ fontSize: 16 }}>{countryCode}</Text> : <Text style={{ fontSize: 16 }}>+92</Text>
                                    }

                                    <Image source={require('../assets/images/downarr.png')} style={styles.imgTeleCode} />
                                </Pressable>


                                <TextInput placeholder={'7333567891'} style={styles.txtinputPhone} value={phone} onChangeText={(txt) => { setPhone(txt) }} />
                            </View>

                        </View>
                    </View>
                    <Text style={[styles.txtEmail, styles.namPhContainerTxt]}>Email</Text>
                    <TextInput placeholder={'ab@gmail.com'} style={[styles.namPhContainerTxtInput, styles.txtinputEmail]} value={email} onChangeText={(txt) => { setEmail(txt) }} />
                    <Text style={[styles.txtEmail, styles.namPhContainerTxt]}>Password</Text>
                    <TextInput placeholder={'34fgV@$'} style={[styles.namPhContainerTxtInput, styles.txtinputEmail]} value={password} onChangeText={(txt) => { setPassword(txt) }} secureTextEntry={true} />
                    <Text style={[styles.txtEmail, styles.namPhContainerTxt]}>CNIC</Text>
                    <TextInput placeholder={'1111-22222-111'} style={[styles.namPhContainerTxtInput, styles.txtinputEmail]} value={cnic} onChangeText={(txt) => { setCnic(txt) }} />

                    <Text style={styles.txtPeInfo}>Shop</Text>
                    <View style={styles.namPhContainer}>
                        <View style={{ flex: 1, }}>
                            <Text style={styles.namPhContainerTxt}>Shop Name</Text>
                            <TextInput placeholder={'AZ Electronics'} style={styles.namPhContainerTxtInput} value={shopName} onChangeText={(txt) => { setShopName(txt) }} />
                        </View>
                        <View style={styles.containerDropDown}>

                            {/*<TextInput placeholder={'AZ Electronics'} style={styles.namPhContainerTxtInput} onChangeText={(txt) => { }} />*/}

                            <Dropdown
                                style={styles.namPhContainerTxtInput}
                                data={jsonShopType}
                                search
                                maxHeight={300}
                                labelField="label"
                                valueField="value"
                                placeholder={'Shop Type'}
                                searchPlaceholder="Search..."
                                value={shopType}
                                onFocus={() => setIsFocus(true)}
                                onBlur={() => setIsFocus(false)}
                                onChange={item => {
                                    // setValue(item.value);
                                    setShopType(item.label)
                                    setIsFocus(false);
                                }}

                            />

                        </View>
                    </View>
                    <View style={styles.contShopAddrs}>
                        <Text style={[styles.txtEmail, styles.namPhContainerTxt, {}]}>Shop Address</Text>
                        <TouchableWithoutFeedback>
                            <Text style={[styles.txtEmail, styles.towifeeAddMore]}>Add more</Text>
                        </TouchableWithoutFeedback>
                    </View>

                    <TextInput style={styles.txtShopAddrsDetail} placeholder='AXZ street, district..' value={shopAddress} onChangeText={(txt) => setShopAddress(txt)} />
                    <Text style={styles.txtPeInfo}>Products</Text>

                    <View style={{ width: '90%', height: 320, backgroundColor: '#EFEEEE', alignSelf: 'center', marginTop: 10, borderRadius: 12, alignItems: 'center' }}>
                        <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 10, width: '95%' }}>
                            <TextInput placeholder={'image.png/jpg'} value={productImage} style={{ height: 50, backgroundColor: '#fff', width: '80%', paddingLeft: 8, fontSize: 18, }} onChangeText={(txt) => { setProductName(txt) }} />
                            <TouchableOpacity style={{ height: 50, backgroundColor: '#fff', justifyContent: 'center', paddingRight: 8 }} onPress={() => {
                                setSelectCamGal('Product');
                                setModalVisible(true);
                            }}>
                                <Image source={require('../assets/images/add.png')} style={{ width: 32, height: 32 }} />
                            </TouchableOpacity>


                        </View>

                        <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 20, paddingHorizontal: 8}}>
                            <TextInput placeholder={'Product Name'} style={{ height: 50, backgroundColor: '#fff', width: 150, paddingLeft: 8, fontSize: 18 }} onChangeText={(txt) => { setProductName(txt) }} />
                            <TextInput placeholder={'Price'} style={{ height: 50, backgroundColor: '#fff', width: 150, paddingLeft: 8, marginLeft: 10, fontSize: 18 }} onChangeText={(txt) => { setProductPrice(txt) }} />
                        </View>
                        <TextInput placeholder={'Description'} style={{ height: 100, backgroundColor: '#fff', width: '95%', paddingLeft: 8, marginTop: 20, fontSize: 18 }} onChangeText={(txt) => { setProdDesc(txt) }} />
                        <TouchableOpacity style={{
                            padding: 10,
                            backgroundColor: '#569A75',
                            justifyContent: 'center',
                            alignItems: 'center',
                            marginTop: 15,
                            borderRadius: 10,
                            width: 120
                        }} onPress={() => {
                            uploadProducts();

                        }}>
                            <Text style={{ color: '#fff', fontWeight: '500', fontSize: 16 }}>Add Product</Text>
                        </TouchableOpacity>
                    </View>
                    <Text style={{
                        fontSize: 20,
                        marginLeft: 20,
                        fontWeight: '500',
                        marginTop: 20,
                        color: '#C6C6C6'
                    }}>Added Products</Text>

                    <View style={{ marginTop: 15, }}>
                        <FlatList data={productData} horizontal showsHorizontalScrollIndicator={false} renderItem={
                            ({ item, index }) => {
                                return (
                                    <View style={{ width: 150, height: 60, backgroundColor: '#EFEEEE', borderRadius: 10, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, marginLeft: 20 }}>
                                        <Text style={{ color: '#000', fontWeight: '500', fontSize: 18 }}>{item.productName}</Text>
                                        <Image source={require('../assets/images/cancel.png')} style={{ width: 24, height: 24, }} />

                                    </View>
                                )
                            }} />
                    </View>

                    <CommonBtn title={'Save'} bgcolor={'#569A75'} textcolor={'#fff'} onPress={() => {
                        uploadPersonalShKpInf();
                        uploadShopData();
                    }} />

                    <CountryPicker
                        show={show}
                        // when picker button press you will get the country object with dial code
                        pickerButtonOnPress={(item) => {
                            setCountryCode(item.dial_code);
                            setShow(false);
                        }}
                        style={{ modal: { height: 300 } }}
                    />
                </View>

                <Modal
                    animationType="slide"
                    transparent={true}
                    visible={modalVisible}
                    onRequestClose={() => {
                        Alert.alert('Modal has been closed.');
                        setModalVisible(!modalVisible);
                    }}>
                    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>

                        <View style={{ width: '80%', height: '30%', backgroundColor: '#fff', borderRadius: 20, borderWidth: 2, borderColor: '#569A75' }}>

                            <TouchableOpacity style={{ alignSelf: 'flex-end', marginTop: 10, marginRight: 10 }} onPress={() => setModalVisible(false)}>
                                <Image source={require('../assets/images/cancel.png')} style={{ width: 28, height: 28 }} />
                            </TouchableOpacity>

                            <View style={{ flex: 1, justifyContent: 'center', }}>
                                <View style={{ flexDirection: 'row', justifyContent: 'space-evenly', }}>
                                    <TouchableOpacity onPress={() => { camera() }}>
                                        <Image source={require('../assets/images/camera.png')} />
                                    </TouchableOpacity>

                                    <TouchableOpacity onPress={() => { gallery() }}>
                                        <Image source={require('../assets/images/gallery.png')} />
                                    </TouchableOpacity>


                                </View>
                            </View>

                        </View>

                    </View>
                </Modal>
            </ScrollView>
        </KeyboardAvoidingView>

    )
}



const styles = StyleSheet.create({
    mainContainer: {
        flex: 1,
        backgroundColor: '#fff',

    },
    headerImage: {
        width: 26,
        height: 26,
        marginTop: 20,
        marginLeft: 20
    },
    imageCircular: {
        width: 120,
        height: 120,
        borderRadius: 120 / 2,
        backgroundColor: '#EFEEEE',
        // alignSelf: 'center',
        marginTop: 20,

    },
    innerContainer: {
        flex: 1,
        backgroundColor: '#fff',
        marginTop: 10,
        paddingBottom: 10
    },
    txtInfo: {
        fontSize: 25,
        marginLeft: 20,
        fontWeight: '600',
        marginTop: 20,
        color: '#569A75'
    },
    txtPeInfo: {
        fontSize: 20,
        marginLeft: 20,
        fontWeight: '500',
        marginTop: 30,
        color: '#569A75'
    },
    namPhContainer: {
        flexDirection: 'row',
        paddingHorizontal: 20,
        marginTop: 10
    },
    namPhContainerTxt: {
        fontSize: 20,
        color: '#000'
    },
    phInnerContainer: {
        flexDirection: 'row',
        alignItems: 'center'
    },
    prebleCoutCode: {
        flexDirection: 'row',
        borderBottomWidth: 1,
        borderColor: '#EFEEEE',
        height: 50,
        alignItems: 'center'
    },
    namPhContainerTxtInput: {
        width: '90%',
        height: 50,
        borderBottomWidth: 1,
        borderColor: '#EFEEEE',
        fontSize: 18
    },
    containerDropDown: {
        flex: 1,
        justifyContent: 'flex-end',
    },
    contShopAddrs: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingRight: 20
    },
    towifeeAddMore: {
        fontSize: 18,
        color: '#569A75'
    },
    txtShopAddrsDetail: {
        fontSize: 20,
        marginLeft: 20,
        marginTop: 10
    },
    txtEmail: {
        marginLeft: 20,
        marginTop: 10,
        color: '#000'
    },
    txtinputEmail: {
        marginLeft: 20
    },
    imgTeleCode: {
        width: 20,
        height: 20,
        tintColor: '#EFEEEE',
        marginLeft: 6
    },
    txtinputPhone: {
        marginLeft: 8,
        borderLeftWidth: 1,
        paddingLeft: 8,
        marginRight: 20,
        width: '70%',
        height: 50,
        borderBottomWidth: 1,
        borderColor: '#EFEEEE',
        fontSize: 18
    }

});

const mapStateToProps = (store) => ({
    currentUserShKpData: store.UsersReducer.currentUserShKpData,
    productsData: store.ProductShopReducer.productsData,
    shopData: store.ProductShopReducer.shopData,


})

const mapDispatchProps = (dispatch) => bindActionCreators({ fetchProductsData, fetchShopData }, dispatch);

export default connect(mapStateToProps, mapDispatchProps)(EditAccount);