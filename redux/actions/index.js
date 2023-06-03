import { FETCH_ALL_PRODUCTS_DATA, FETCH_ALL_PRODUCTS_SHOPS_DATA, FETCH_ALL_SHOPS_DATA, FETCH_CURRENT_USERS_DATA, FETCH_CURRENT_USER_CU_DATA, FETCH_CURRENT_USER_SHKP_DATA, FETCH_PRODUCTS_DATA, FETCH_SHOP_DATA } from '../constants';
import firestore from '@react-native-firebase/firestore';
import auth from '@react-native-firebase/auth';

export function reload() {
    return ((dispatch) => {

        dispatch(fetchCurrentUserShKpData());
        dispatch(fetchCurrentUserCuData());
        dispatch(fetchProductsData());
        dispatch(fetchShopData());
        dispatch(fetchAllProductsShopsData());
        dispatch(fetchAllProductsData());
        dispatch(fetchAllShopsData());
        dispatch(fetchCurrentUsersData());
    })
}

export function fetchCurrentUserShKpData() {
    return ((dispatch) => {
        // console.log('fetchUsersData');

        firestore()
            .collection("usersShopkeepers")
            .doc(auth().currentUser.uid)
            .get()
            .then((snapshot) => {

                const currentUserShKpData = snapshot._data;
                // console.log('currentUserShKpData: ', currentUserShKpData);

                dispatch({ type: FETCH_CURRENT_USER_SHKP_DATA, currentUserShKpData })
            })
    })
}

export function fetchCurrentUserCuData() {
    return ((dispatch) => {
        // console.log('fetchUsersData');

        firestore()
            .collection("usersCustomers")
            .doc(auth().currentUser.uid)
            .get()
            .then((snapshot) => {

                const currentUserCuData = snapshot._data;
                console.log('currentUserCuData: ', currentUserCuData);

                dispatch({ type: FETCH_CURRENT_USER_CU_DATA, currentUserCuData })
            })
    })
}

export function fetchProductsData() {
    return ((dispatch) => {
        // console.log('fetchUsersData');

        firestore().collection("products")
            .doc(auth().currentUser.uid)
            .collection("current_user_products")
            .get()
            .then((snapshot) => {

                const productsData = snapshot.docs.map(doc => {
                    const data = doc.data();
                    const id = doc.id;
                    return { id, ...data }
                })
                dispatch({ type: FETCH_PRODUCTS_DATA, productsData })
            })
    })
}

export function fetchShopData() {
    return ((dispatch) => {
        // console.log('fetchUsersData');

        firestore().collection("shopData")
            .doc(auth().currentUser.uid)
            .get()
            .then((snapshot) => {

                const shopData = snapshot._data;
                // console.log('shopData: ', shopData);

                dispatch({ type: FETCH_SHOP_DATA, shopData })
            })
    })
}

export function fetchAllProductsShopsData() {
    return ((dispatch) => {
        // console.log('fetchUsersData');

        firestore().collection("allProductsShops")
            .get()
            .then((snapshot) => {

                const allProductsShopsData = snapshot.docs.map(doc => {
                    const data = doc.data();
                    const id = doc.id;
                    return { id, ...data }
                })
                console.log('allProductsShopsData: ', allProductsShopsData);
                dispatch({ type: FETCH_ALL_PRODUCTS_SHOPS_DATA, allProductsShopsData })
            })
    })
}

export function fetchAllProductsData() {
    return ((dispatch) => {
        // console.log('fetchUsersData');

        firestore().collection("allProductsShops")
            .where('itemType', '==', 'Product')
            .get()
            .then((snapshot) => {

                const allProductsData = snapshot.docs.map(doc => {
                    const data = doc.data();
                    const id = doc.id;
                    return { id, ...data }
                })
                console.log('allProductsData: ', allProductsData);
                dispatch({ type: FETCH_ALL_PRODUCTS_DATA, allProductsData })
            })
    })
}

export function fetchAllShopsData() {
    return ((dispatch) => {
        // console.log('fetchUsersData');

        firestore().collection("allProductsShops")
            .where('itemType', '==', 'Shop')
            .get()
            .then((snapshot) => {

                const allShopsData = snapshot.docs.map(doc => {
                    const data = doc.data();
                    const id = doc.id;
                    return { id, ...data }
                })
                console.log('allShopsData: ', allShopsData);
                dispatch({ type: FETCH_ALL_SHOPS_DATA, allShopsData })
            })
    })
}

export function fetchCurrentUsersData() {
    return ((dispatch) => {
        // console.log('fetchUsersData');

        firestore()
            .collection("users")
            .doc(auth().currentUser.uid)
            .get()
            .then((snapshot) => {

                const currentUsers = snapshot._data;
                console.log('currentUsers: ', currentUsers);

                dispatch({ type: FETCH_CURRENT_USERS_DATA, currentUsers })
            })
    })
}