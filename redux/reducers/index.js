import { combineReducers } from "redux";
import UsersReducer from "./UsersReducer";
import ProductShopReducer from "./ProductShopReducer";

const rootReducer = combineReducers({ UsersReducer, ProductShopReducer });

export default rootReducer;