import { StyleSheet, Text, View, FlatList } from 'react-native'
import React, { useEffect, useState } from 'react'
import { fetchProductsData } from '../redux/actions';
import { connect } from 'react-redux';
import { bindActionCreators } from 'redux';
import ProductCard from '../common/ProductCard';

const MyProducts = (props) => {
    const [product, setProduct] = useState([]);

    useEffect(() => {

        console.log('props.productsDataMy: ', props.productsData);

        setProduct(props.productsData)


    }, [props.productsData])
    return (
        <View>
            <FlatList data={product} renderItem={({ item, index }) => {
                console.log('item: ', item.productName);
                return (
                    <View>
                        <ProductCard image={item.productImage} name={item.productName} price={item.productPrice} />

                    </View>
                )
            }} />
        </View>
    )
}

const mapStateToProps = (store) => ({
    productsData: store.ProductShopReducer.productsData,

})

const mapDispatchProps = (dispatch) => bindActionCreators({fetchProductsData}, dispatch);

export default connect(mapStateToProps, mapDispatchProps)(MyProducts)

const styles = StyleSheet.create({})