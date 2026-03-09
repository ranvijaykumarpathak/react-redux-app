import { createSlice } from "@reduxjs/toolkit";

const bankSlice=createSlice({
    name:"bank",
    initialState:
    {
        balance:5000
    },
    reducers:{
        deposit:(state, action)=>{
            state.balance+=action.payload;
        },
        withdraw:(state, action)=>{
            state.balance-=action.payload;
        }
        
    }
    });
export const {deposit,withdraw} = bankSlice.actions
export default bankSlice.reducer;