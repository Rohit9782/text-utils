import React, {useState} from 'react'

export default function TextForm(props) {
    const handleUpClick = ()=>{
        // console.log("Uppercase Was Clicked" + text); 
        let newText = text.toUpperCase();
        setText(newText)  
        props.showAlert("Convert to Uppercase!!", 'success');
    }

    const handleLoClick = ()=>{
    // console.log("Lower Was Clicked" + text); 
    let newText = text.toLowerCase();
    setText(newText)
    props.showAlert("Convert to Lowercase!!", 'success');
  
    }

    const handleClearClick = ()=>{
    // console.log("Lower Was Clicked" + text); 
    let newText = '';
    setText(newText)  
    props.showAlert("Box has been cleared", 'success');

    }

    const handleOnChange = (event)=>{
        console.log('On Change');
        setText(event.target.value);
    }
    const[text, setText] = useState('');
  return (
    <>
        <div className='container' style={{ color:props.mode==='dark'?'white':'#042743' }}>
            <h1>{props.heading}</h1>
            <div className="form-floating">
                <textarea className="form-control" value={text} onChange={handleOnChange} style={{ background:props.mode==='dark'?'#13466e':'white',
                     color:props.mode==='dark'?'white':'#042743' }} id="mybox"></textarea>
            </div>

            <button disabled={text.length===0} className="btn btn-primary my-3 mx-2" onClick={handleUpClick}>Convrt to Upper Case</button>
            <button disabled={text.length===0} className="btn btn-success my-3 mx-2" onClick={handleLoClick}>Convrt to Lower Case</button>
            <button disabled={text.length===0} className="btn btn-success my-3 mx-2" onClick={handleClearClick}>Clear all</button>


        </div>
        <div className="container my-3" style={{ color:props.mode==='dark'?'white':'#042743' }}>
            <h1>Your text summery</h1>
            <p>{text.split(/\s+/).filter((element)=>{return element.length!==0}).length} words and {text.length} characters</p>
            <p>{0.008 * text.split(" ").filter((element)=>{return element.length!==0}).length} Minutes Read</p>
            <h2>Preview</h2>
            <p>{text.length>0?text:"Enter Somthing in the textbox above to preview it here"}</p>
        </div>
    </>
  )
}
