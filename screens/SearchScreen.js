import { StyleSheet, Text, View, TextInput, FlatList, TouchableOpacity, Image } from 'react-native'
import React, { useState } from 'react'
import auth from '@react-native-firebase/auth';
import firestore from '@react-native-firebase/firestore';
import { connect } from 'react-redux';
import { bindActionCreators } from 'redux';
import { reload, fetchShopData } from '../redux/actions';
import { useNavigation } from '@react-navigation/native';

const SearchScreen = (props) => {
  const [usersSugg, setUsersSugg] = useState([]);
  const [url, setUrl] = useState([]);
  const [visible, setVisible] = useState(false);
  const [searchData, setSearchData] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(1);
  const [itemTypeName, setItemTypeName] = useState('productName');
  const [items, setItems] = useState([]);
  const navigation = useNavigation();

  function queryByProductsShopsName(searchName) {

    if (selectedCategory == 1) {
      
      const newData = props.allProductsData.filter(itm => {
        console.log('itm : ', itm.productName);
        const itemData = itm.productName.toUpperCase();
        const textData = searchName.toUpperCase();
        return itemData.indexOf(textData) > -1;
      })
      console.log('newDataPr : ', newData);
      setSearchData(newData);

    } else {
      
      const newData = props.allShopsData.filter(itm => {
        console.log('itm : ', itm.shopName);
        const itemData = itm.shopName.toUpperCase();
        const textData = searchName.toUpperCase();
        return itemData.indexOf(textData) > -1;
      })
      console.log('newDataSh : ', newData);
      setSearchData(newData);
    }


  }

  function click() {
    setVisible(true);
  }

  return (
    <View style={{ flex: 1, backgroundColor: '#fff' }}>

      <View style={{ width: '100%', height: 60, elevation: 10, backgroundColor: '#fff', justifyContent: "flex-end" }}>
        <View style={{ flexDirection: 'row', paddingHorizontal: 25, }}>

          <View style={{ flex: 0.35, justifyContent: 'center' }}>
            <TouchableOpacity onPress={() => navigation.goBack()}>
            <Image source={require('../assets/images/back.png')} style={{ width: 24, height: 24, marginBottom: 8 }} />
            </TouchableOpacity>
          </View>

          <View style={{ flexDirection: 'row', marginBottom: 1, flex: 1, }}>

            <TouchableOpacity style={{ borderBottomWidth: 1, borderColor: selectedCategory == 1 ? '#569A75' : '#fff', paddingBottom: 10 }} onPress={() => {
              setSelectedCategory(1)
              setItemTypeName('shopName')
            }}>
              <Text style={{ fontSize: 22, fontWeight: '600', color: selectedCategory == 1 ? '#569A75' : '#000', }}>Products</Text>
            </TouchableOpacity>

            <TouchableOpacity style={{ marginLeft: 35, borderBottomWidth: 1, borderColor: selectedCategory == 2 ? '#569A75' : '#fff', paddingBottom: 10 }} onPress={() => {
              setSelectedCategory(2)
              setItemTypeName('productName')
            }}>
              <Text style={{ fontSize: 22, fontWeight: '600', color: selectedCategory == 2 ? '#569A75' : '#000', }}>Shops</Text>
            </TouchableOpacity>

          </View>

        </View>

      </View>

      <View style={{
        flexDirection: 'row', alignItems: 'center', paddingHorizontal: 20, backgroundColor: '#EFEFEF', borderRadius: 8,
        height: 60,
        width: '90%',
        marginTop: 25,
        marginLeft: 20
      }}>

        <Image source={require('../assets/images/search.png')} style={{ width: 20, height: 20, }} />

        <TextInput
          style={{
            color: '#8E8E8E',
            width: '80%',
            marginLeft: 20,
            
          }}
          placeholder="Search"
          onChangeText={(search) => queryByProductsShopsName(search)} onPressIn={() => click()} />

      </View>
      <View style={{ width: '90%', alignSelf: 'center' }}>
        <FlatList
          style={{ backgroundColor: 'white', marginTop: 5 }}
          numColumns={1}
          horizontal={false}
          data={searchData}
          renderItem={({ item }) => (

            <TouchableOpacity onPress={{}}>
              <View style={{ flexDirection: 'row', paddingHorizontal: 10, marginTop: 20, alignItems: 'center', height: 80, borderWidth: 1, borderColor: '#569A75' }}>
                <View style={{ width: 66, height: 66, borderRadius: 66 / 2, borderWidth: 1 }}>
                  <Image source={{ uri: item.itemType == 'Product' ? item.productImage : item.shopImage }} style={{ width: 65, height: 65, borderRadius: 65 / 2 }} />
                </View>

                <Text style={{ marginLeft: 15, fontSize: 25, fontWeight: '500' }}>{item.itemType == 'Product' ? item.productName : item.shopName}</Text>
              </View>
            </TouchableOpacity>

          )}
        />
      </View>
    </View>
  )
}

const mapStateToProps = (store) => ({
  allProductsData: store.ProductShopReducer.allProductsData,
  allShopsData: store.ProductShopReducer.allShopsData,

})

const mapDispatchProps = (dispatch) => bindActionCreators({ reload, fetchShopData }, dispatch);


export default connect(mapStateToProps, mapDispatchProps)(SearchScreen)

const styles = StyleSheet.create({})