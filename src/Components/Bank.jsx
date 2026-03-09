import { useDispatch, useSelector } from "react-redux";
import { deposit, withdraw } from "../Features/bankSlice";

function Bank()
{
    const balance=useSelector((state)=>state.bank.balance)
    const dispatch=useDispatch();
   
    return(
        <>
        <h2>Account Balance : {balance}</h2>
        <button onClick={()=>dispatch(deposit(1000))}>
            Deposit
        </button>
      
        <button onClick={()=>dispatch(withdraw(500))}>
            Withdraw
        </button>
        </>
        
    )
}

export default Bank;