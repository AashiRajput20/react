import React  from "react";
function InputBox({
    label,
    amount,
    amountChange,
    selectCurrency = "usd",
    currencyChange,
    currencyOptions = [],
}){

    return(
        <div className="w-full flex ">
            <div className="w-2/3 flex flex-col mx-2">
            <label >
                {label}
            </label>
            <input
            type = "number"
            value={amount}
            onChange={(e)=>{
                amountChange && amountChange(Number(e.target.value))
            }}
            />
            </div>

            <div className="w-2/3 flex-col">
            <p>currency type</p>
            <select
                value = {selectCurrency}
                onChange={(e) => currencyChange && currencyChange(e.target.value)}
                >

                    {currencyOptions.map((currency) => (
                            <option key={currency} value={currency}>
                            {currency}
                            </option>
                        ))}
            </select>
            </div>
        </div>
    );
}

export default InputBox;