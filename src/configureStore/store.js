import {createStore} from "redux";
import {accountReducer} from "../reducer/accountReducer.js";

const initState = {
    balance: 0,
    quote: 'Winter is coming...'
};

export const store = createStore(accountReducer, initState);