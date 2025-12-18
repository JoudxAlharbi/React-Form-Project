import "./Form.css";
export default function Model({isOpen ,errorMsg}) {
    if(!isOpen){
        return null;
    }
  return (
    <div id="model">
      <div id="model-content">
        {errorMsg ? <h2 style={{color:"red"}}>{  
        errorMsg}</h2> : <h1>loan has been submitted successfully!</h1>}
      </div>
    </div>
  );
}
