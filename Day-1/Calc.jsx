import { useState } from "react"

function Calc(){

    const[itemText, setText] = useState("");
    const[expences, setExpences] = useState([]);

    const val = (event)=>{
        const currentVal = event.target.value;
        setText(currentVal)
    }

    const handlAdd = ()=>{
        if(itemText.trim() !== ""){
            setExpences([...expences, itemText]);
            setText("");
        }
    }


    return(<>
    <div className="container">
        <p>Display written:</p>
        <p>{itemText}</p>
        <p>Display pushed:</p>
        <ul>
            {expences.map((expence)=>(<li key={Date.now} >{expence}</li>))}
        </ul>
        <p>Input tab:</p>
        <input type="text" placeholder="Enter value" value={itemText} onChange={val} />
        <p>Push and display:</p>
        <button onClick={handlAdd} >Click to push</button>
    </div>
    </>)
}

export default Calc