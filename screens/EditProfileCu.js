import { StyleSheet, Text, View, Image, TextInput, KeyboardAvoidingView, ScrollView, TouchableOpacity, TouchableWithoutFeedback, Pressable, FlatList, Modal } from 'react-native'
import React, { useEffect, useState } from 'react'
import { CountryPicker } from "react-native-country-codes-picker";
import { Dropdown } from 'react-native-element-dropdown';
import { shopType } from '../jsonfiles/shopType';
import { useNavigation } from '@react-navigation/native';
import CommonBtn from '../common/CommonBtn';
import { launchCamera, launchImageLibrary } from 'react-native-image-picker';
import { connect } from 'react-redux'
import firestore from '@react-native-firebase/firestore';
import auth from '@react-native-firebase/auth';
import { bindActionCreators } from 'redux';
import { fetchProductsData } from '../redux/actions';

const EditAccountCu = (props) => {
    const [show, setShow] = useState(false);
    const [countryCode, setCountryCode] = useState('');
    const [value, setValue] = useState(null);
    const [isFocus, setIsFocus] = useState(false);
    const [productData, setProductData] = useState(null);
    const [image, setImage] = useState('');
    const [userName, setUserName] = useState('');
    const [phone, setPhone] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [cnic, setCnic] = useState('');
    const [modalVisible, setModalVisible] = useState(false);
    const navigation = useNavigation();


    useEffect(() => {
        console.log('props.currentUserCuData: ', props.currentUserCuData);

        if (props.currentUserCuData) {
            setEmail(props.currentUserCuData.email);
            setPassword(props.currentUserCuData.password);
            setUserName(props.currentUserCuData.userName);
            setPhone(props.currentUserCuData.phone);
            setCnic(props.currentUserCuData.cnic);
            setImage(props.currentUserCuData.image);
        }

        // setShopName(props.shopData.shopName);
        // setShopType(props.shopData.shopType);
        // setShopAddress(props.shopData.shopAddress);
        setProductData(props.productsData);

    }, []);

    const camera = async () => {
        const result = await launchCamera({ mediaType: 'photo' });
        const image = result.assets.map(img => {
            return img.uri;
        })
        console.log('image: ', image);
        console.log('image: ', image[0]);

        setImage(image[0]);
    }

    const gallery = async () => {
        const result = await launchImageLibrary({ mediaType: 'photo' });
        const image = result.assets.map(img => {
            return img.uri;
        })
        console.log('imageGallery: ', image);
        console.log('result: ', result);
        console.log('imageGalleryimage[0]: ', image[0]);

        setImage(image[0]);
    }

    let uploadPersonalCuInf = () => {
        firestore().collection("usersCustomers")
            .doc(auth().currentUser.uid)
            .set({
                userName,
                phone: (countryCode + phone),
                email,
                password,
                cnic,
                image,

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

                        }}>{userName}</Text></Text>
                    </View>

                </View>

                <View style={{width: 120, alignSelf: 'center'}}>
                    {
                        image != '' ?

                            <Image source={{ uri: image }} style={styles.imageCircular} />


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
                                <Text style={{ fontSize: 50, fontWeight: '400', color: '#fff' }}>{userName.charAt(0) + userName.charAt(1)}</Text>
                            </View>

                    }

                    <TouchableOpacity onPress={() => setModalVisible(true)}>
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
                    <TextInput placeholder={'34fgV@$'} style={[styles.namPhContainerTxtInput, styles.txtinputEmail]} value={password} onChangeText={(txt) => { setPassword(txt) }} />
                    <Text style={[styles.txtEmail, styles.namPhContainerTxt]}>CNIC</Text>
                    <TextInput placeholder={'1111-22222-111'} style={[styles.namPhContainerTxtInput, styles.txtinputEmail]} value={cnic} onChangeText={(txt) => { setCnic(txt) }} />

                    <CommonBtn title={'Save'} bgcolor={'#569A75'} textcolor={'#fff'} onPress={() => {
                        uploadPersonalCuInf();

                    }} />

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
        justifyContent: 'flex-end'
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

})

const mapStateToProps = (store) => ({
    currentUserCuData: store.UsersReducer.currentUserCuData,

})

const mapDispatchProps = (dispatch) => bindActionCreators({}, dispatch);


export default connect(mapStateToProps, mapDispatchProps)(EditAccountCu);
