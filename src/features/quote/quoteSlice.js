import {createSlice} from "@reduxjs/toolkit";

const quoteSlice = createSlice({
    name: 'quote',
    initialState: 'Winter is coming...',
    reducers: {
        quote: (state, action) => action.payload,
    }
})

export const {putQuote} = quoteSlice.actions;
export default quoteSlice.reducer;