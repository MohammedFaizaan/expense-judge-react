import { useState } from "react"

function Calc(){

    const[expences, setExpences] = useState([{name: "Dosa", price: 50}]);
    const[itemText, setText] = useState("");
    const[itemPrice, setItemPrice] = useState("");

    const val = (event)=>{
        const currentVal = event.target.value;
        setText(currentVal)
    }

    const itemP = (event)=>{
        const Iprice = event.target.value;
        setItemPrice(Iprice);
    }

    const handlAdd = ()=>{
        if(itemText.trim() == "") return
        if(itemPrice.trim() == 0) return
        
            const newObj = {
                name: itemText,
                price: itemPrice
            }
            setExpences([...expences, newObj]);
            setText("");
            setItemPrice("");
    }


    return(<>
    <div className="container">
        <p>Display written:</p>
        <p>{itemText}</p>
        <p>{itemPrice}</p>
        <p>Display pushed:</p>
        <ul>
            {expences.map((expence, index)=>(<li key={index} >Item: {expence.name}, Price: {expence.price}</li>))}
        </ul>
        <p>Input tab:</p>
        <input type="text" placeholder="Enter Name of item" value={itemText} onChange={val} />
        <input type="text" placeholder="Enter Price of item" value={itemPrice} onChange={itemP} />

        <p>Push and display:</p>
        <button onClick={handlAdd} >Click to push</button>
    </div>
    </>)
}

export default Calc