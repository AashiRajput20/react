import { useState } from 'react'
import {InputBox} from './components'
import useCurrencyInfo from './hooks/useCurrencyInfo'

function App() {
  const [amount, setAmout] = useState(0);
  const [from,setFrom] = useState("usd");
  const [to,setTo] = useState("inr");
  const [convertedAmount, setConvertedAmout] = useState(0);

  const currencyInfo = useCurrencyInfo(from);
  const options = Object.keys(currencyInfo);

  const swap = () => {
  setFrom(to);
  setTo(from);
  setAmout(convertedAmount);
  
  // Trigger conversion with updated currency values
  setTimeout(() => {
    setConvertedAmout(amount * currencyInfo[from]);
  }, 0);
};

 
   const convert = () => {
    setConvertedAmout(amount * currencyInfo[to])
   }
  return (
    <>
      <div className='bg-pink-400 h-screen w-screen flex justify-center items-center'>
        <div className='bg-pink-300 h-2/3 w-2/3 flex flex-col justify-center items-center rounded-xl'>
        <form className="w-full  flex flex-col items-center gap-4"
                    onSubmit={(e) => {
                        e.preventDefault();
                        convert()
                       
                    }}
                >

        <div className='bg-pink-200 h-28 w-2/3 flex justify-between align-items gap-4 rounded-xl my-1 outline outline-2 '>
        <InputBox
        label = "from"
        amount = {amount}
        currencyOptions = {options}
        currencyChange = {(currency) => setFrom(currency)}
        selectCurrency = {from}
        amountChange = {(amount) => setAmout(amount)}
        />
        </div>
        <button className='bg-pink-600 text-white px-4 py-1 rounded'
        onClick={swap}
        >swap</button>

        <div className='bg-pink-200 h-28 w-2/3 flex justify-between align-items gap-4 rounded-xl my-1 outline outline-2'>
        <InputBox
        label="To"
        amount={convertedAmount}
        currencyOptions={options}
        currencyChange={(currency) => setTo(currency)}
        selectCurrency={to}
        />
        </div>
        <button type='submit' className='w-2/3 bg-pink-600 text-white px-2 py-2 rounded'>CONVERT {from.toUpperCase()} to {to.toUpperCase()}</button>
        </form>
        </div>
      </div>
    </>
  )
}

export default App
