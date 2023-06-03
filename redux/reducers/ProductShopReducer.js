import { FETCH_ALL_PRODUCTS_DATA, FETCH_ALL_PRODUCTS_SHOPS_DATA, FETCH_ALL_SHOPS_DATA, FETCH_PRODUCTS_DATA, FETCH_SHOP_DATA } from "../constants";

const initialState = {
    productsData: [],
    shopData: [],
    allProductsShopsData: [],
    allProductsData: [],
    allShopsData: [],
}

export default ProductShopReducer = (state = initialState, action) => {
    switch (action.type) {
        case FETCH_PRODUCTS_DATA:
            return {
                ...state,
                productsData: action.productsData
            }
        case FETCH_SHOP_DATA:
            return {
                ...state,
                shopData: action.shopData
            }
            case FETCH_ALL_PRODUCTS_SHOPS_DATA:
            return {
                ...state,
                allProductsShopsData: action.allProductsShopsData
            }
            case FETCH_ALL_PRODUCTS_DATA:
            return {
                ...state,
                allProductsData: action.allProductsData
            }
            case FETCH_ALL_SHOPS_DATA:
            return {
                ...state,
                allShopsData: action.allShopsData
            }
        default:
            return state;
    }
}