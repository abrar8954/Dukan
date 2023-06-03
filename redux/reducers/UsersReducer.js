import { FETCH_CURRENT_USERS_DATA, FETCH_CURRENT_USER_CU_DATA, FETCH_CURRENT_USER_SHKP_DATA } from "../constants";

const initialState = {
    currentUserShKpData: [],
    currentUserCuData: [],
    currentUsers: [],
}

export default UsersReducer = (state = initialState, action) => {
    switch (action.type) {
        case FETCH_CURRENT_USER_SHKP_DATA:
            return {
                ...state,
                currentUserShKpData: action.currentUserShKpData
            }
        case FETCH_CURRENT_USER_CU_DATA:
            return {
                ...state,
                currentUserCuData: action.currentUserCuData
            }
            case FETCH_CURRENT_USERS_DATA:
            return {
                ...state,
                currentUsers: action.currentUsers
            }
        default:
            return state;
    }
}