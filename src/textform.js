import React, {useState} from "react"
import translate from "translate";

export default function TextForm(props){

    const [text,setText] = useState("Enter Your Text Here");
    const [textColor,setTextColor]= useState("black");
    const [isBold,setisBold]= useState(false);
    const [bgColor,setBgColor]= useState("white");
    const [isOn, setIsOn] = useState(false);

    const onUpclick = ()=>{
        console.log("Your Function Click!!!")
        let newtext= text.toUpperCase();
        setText(newtext);
    }

    const onLowclick = ()=>{
        console.log("Your Function Click!!!")
        let newtext= text.toLowerCase();
        setText(newtext);
    }

    const onUpChange = (event) =>{
        console.log("On Change!!!!!")
        setText(event.target.value);
    }

    const convertGujarati = async () =>{
        try{
            let result= await translate(text,{to:"gu"
        });

        setText(result || "");
    }catch(error){
        console.log(error);
        alert("Translation Error");
    }
    }

    const convertHindi = async () =>{
        try{
            let result= await translate(text,{to:"hi"
        });

        setText(result || "");
    }catch(error){
        console.log(error);
        alert("Translation Error");
    }
    }

    const changeColor = () =>{
       if(textColor=== "black")
       {
            setTextColor("red");
       }
       else
       {
            setTextColor("blue");
       }
    };

    const makeBold = ()=>{
        setisBold(!isBold);
    };

    const toggleDarkMode = ()=>{
        if(bgColor === "white")
        {
            setBgColor("black"); 
            setTextColor("white");   
        }
        else
        {
            setBgColor("white");
            setTextColor("black");
        }
    }

    return(
        <>

        <div className="form-group text-center" style={{backgroundColor:bgColor,color:textColor}}>
        <h1>{props.title}</h1>
        <div className="form-group pt-5 text-center">
        <label for="emailInput">Email Address</label>

        <textarea className="form-control my-3 mx-5" value={text} onChange={onUpChange}  style={{
            fontWeight: isBold ? "bold" : "normal"
            }} ></textarea>

        <button className="btn btn-success my-3 mx-5" onClick={onUpclick}>UpperCase</button>
        
        <button className="btn btn-success my-3 mx-5" onClick={onLowclick}>LowerCase</button>

        <button className="btn btn-success my-3 mx-5" onClick={convertGujarati}>Gujarati</button>

        <button className="btn btn-success my-3 mx-5" onClick={convertHindi}>Hindi</button>

        <button className="btn btn-success my-3 mx-5" onClick={changeColor}>Color</button>

        <button className="btn btn-success my-3 mx-5" onClick={makeBold}>Bold</button>

        <button className="btn btn-success mx-2" onClick={toggleDarkMode}>Dark Mode</button>
        
        </div>
        

        <div className="container-fluid">
            <h2>Your Text Summary</h2>
            <p>{text.split(" ").length -1} Word and {text.length} Characters</p>
            <p>{0.008 * text.split(" ").length}Time</p>
            <h2>Preview</h2>
            <p>{text}</p>
        </div>
        </div>
       
        </>
    )
}

