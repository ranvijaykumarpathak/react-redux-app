import { configureStore } from "@reduxjs/toolkit";
import bankReducer from "../Features/bankSlice"

export const store=configureStore({
    reducer: {
       bank:bankReducer
    }
});