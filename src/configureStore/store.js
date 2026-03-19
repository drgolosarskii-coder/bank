import {createStore} from "redux";
import {accountReducer} from "../reducer/accountReducer.js";

const initState = {
    balance: 0
};

export const store = createStore(accountReducer, initState);