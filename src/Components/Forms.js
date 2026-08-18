import React,{useState} from 'react'


export default function Forms(props) {
    const handleOnClick=()=>{
        let newText =text.toUpperCase();
        setText(newText);
        props.alert1("Converted to Uppercase","success")
    }

    const handleonLowercase=()=>{
        let text1=text.toLowerCase();
        setText(text1);
        props.alert1("Converted to Lowercase","success")
    }
    const handleOnChange=(event)=>{
        console.log("On Chnage");
        setText(event.target.value);
        props.alert1("Text changed","info")
    }

     const[text, setText]=useState("")
    return (
        <>
    <div>
    
  <div className="mb-3">
  <label htmlFor="myTextarea" className="form-label"><h3>{props.lable}</h3>

  </label>
  <textarea className="form-control" id="myTextarea" value={text} onChange={handleOnChange} rows="3"></textarea>
</div>
      <  button type="button"onClick={handleOnClick} className="btn btn-primary">Convert To Uppercase</button>
      <button type="button" onClick={handleonLowercase} className="btn btn-primary mx-2">Convert To Lowercase</button>
    </div> 
    <div className="container my-3">
        <h3>Your Text Summary</h3>
        <p>{text.split(" ").length} words and {text.length} characters</p>
        <p>{0.008 * text.split(" ").length} minutes to read</p>
        <p>Preview: {text.length>0?text:"Enter something to preview"}</p>
    </div>
    </>
  )

}
