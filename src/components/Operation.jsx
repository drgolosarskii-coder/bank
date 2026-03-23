import {useState} from "react";
import {deposit, withdraw} from "../actions/accountActions.js";
import {useDispatch} from "react-redux";
import {putQuote} from "../actions/quoteAction.js";

const Operation = () => {
    const [sum, setSum] = useState(0);
    const dispatch = useDispatch();
    const fetchQuote = () => {
        dispatch(putQuote('Please wait...'))
        fetch('https://api.gameofthronesquotes.xyz/v1/random')
            .then(res => res.json())
            .then(data => dispatch(putQuote(data.sentence)))
            .catch(err => console.log(err));
    }

    return (
        <>
            <div className={'flex justify-center'}>
                <button
                    className={'bg-blue-500 hover:bg-blue-950 text-white font-bold py-3 px-4 rounded-lg'}
                    onClick={() => dispatch(withdraw(sum))}>Withdraw
                </button>
                <input
                    className={'text-center mx-4 border font-bold py-3 px-4 rounded-lg text-white'}
                    onChange={(e) => setSum(+e.target.value)}
                    value={sum}
                    type="number"
                    min="0"/>
                <button
                    className={'bg-blue-500 hover:bg-blue-950 text-white font-bold py-3 px-4 rounded-lg'}
                    onClick={() => dispatch(deposit(sum))}>Deposit
                </button>
            </div>
            <div className={'flex justify-center mt-4'}>
                <button
                    onClick={fetchQuote}
                    className={'bg-blue-300 hover:bg-blue-500 text-white font-bold py-3 px-10 rounded-lg'}
                >Get quite
                </button>
            </div>
        </>
    );
};

export default Operation;