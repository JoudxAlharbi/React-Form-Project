import { useState } from "react";
import "./Form.css";
import Model from "./Model";

export default function Form() {
  const [FomrData, setFormData] = useState({
    name: "",
    PhoneNumber: "",
    age: "",
    employed: false,
    salary: "",
  });
  const[errorMsg, setErrorMsg]=useState(null);
  let btnClass = "";

  let btnisDisabled =
    !FomrData.name ||
    !FomrData.PhoneNumber ||
    !FomrData.age ||
    !FomrData.salary;

  if (btnisDisabled) {
    btnClass = "disabled";
  }

  const [showModel, setShowModel] = useState(false);
  function validate(event) {
    event.preventDefault();
    setErrorMsg(null);
    if (FomrData.PhoneNumber.length < 10) {
      setErrorMsg("Phone number should be 10 digits");
    } else if (FomrData.age < 18 || FomrData.age > 100) {
      setErrorMsg("Age should be between 18 and 100");
    }
    setShowModel(true);
  }
  function closeModel() {
    if (showModel){
    setShowModel(false);
  }

  }
  return (
    
    <div 
    onClick={closeModel}
    className="container">
      <form
        id="form"
        style={{ display: "flex", flexDirection: "column" }}
        onSubmit={(event) => {
          event.preventDefault();
          console.log(FomrData);
        }}
      >
        <h1>Loan Application Form</h1>
        <hr></hr>
        <label>Name:</label>
        <input
          type="text"
          value={FomrData.name}
          onChange={(event) => {
            setFormData({ ...FomrData, name: event.target.value });
          }}
        />
        <br></br>
        <label>Phone Number:</label>
        <input
          type="tel"
          value={FomrData.PhoneNumber}
          onChange={(event) => {
            setFormData({ ...FomrData, PhoneNumber: event.target.value });
          }}
        />
        <br></br>
        <label>Age:</label>
        <input
          value={FomrData.age}
          onChange={(event) => {
            setFormData({ ...FomrData, age: event.target.value });
          }}
        />
        <br></br>
        <div className="checkbox-row">
          <label>Are you employed?</label>
          <input
            type="checkbox"
            checked={FomrData.employed}
            onChange={(event) => {
              setFormData({ ...FomrData, employed: event.target.checked });
            }}
          />
        </div>
        <br></br>
        <label>Salary:</label>
        <select
          value={FomrData.salary}
          onChange={(event) => {
            setFormData({ ...FomrData, salary: event.target.value });
          }}
        >
          <option value="">Select salary</option>
          <option>Less than $20,000</option>
          <option>$20,000 - $50,000</option>
          <option>$50,000 - $100,000</option>
          <option>More than $100,000</option>
        </select>

        <br></br>
        <button
          id="btn"
          className={btnClass}
          onClick={validate}
          disabled={btnisDisabled}
          type="submit"
        >
          Submit
        </button>
      </form>

      <Model isOpen={showModel} errorMsg={errorMsg} />
    </div>
  );
}