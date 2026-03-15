import { useState } from 'react'
import './App.css'

function App() {
  const [show,setshow]=useState(false);
  const [noshow,setnoshow]=useState(true);
  const [name,setname]=useState('');
  const [data,setdata]=useState('');
  const [cvcnum,setcvcnum]=useState('');
  const [month,setmonth]=useState('');
  const [year ,setyear]=useState('');
  const [nameErr, setNameErr] = useState(false);
  const [cardErr, setCardErr] = useState(false);
  const [monthErr, setMonthErr] = useState(false);
  const [yearErr, setYearErr] = useState(false);
  const [cvcErr, setCvcErr] = useState(false);
   const [error, setError] = useState(false);
  const click=()=>{
  const nameValid = name.trim() !== "";
  const dataValid = data.replace(/\s/g, "").length === 16;
  const monthValid = month !== "";
  const yearValid = year !== "";
  const cvcnumValid = cvcnum.length === 3;
  setError(true);
  setNameErr(!nameValid);
  setCardErr(!dataValid);
  setMonthErr(!monthValid);
  setYearErr(!yearValid);
  setCvcErr(!cvcnumValid);
  if (nameValid && dataValid && monthValid && yearValid && cvcnumValid){
    setshow(true);
    setnoshow(false);
  }
  }
  const noclick=()=>{
    setnoshow(true);
    setshow(false);
    setname('');
    setdata('');
    setmonth('');
    setyear('');
    setcvcnum('');
    setError(false);
  }
  const handleChange = (e) => {
    let value = e.target.value.replace(/\D/g, "");
    value = value.replace(/(.{4})/g, "$1 ").trim(); 
    setdata(value);
  };

  return (
   <div>
   <div className='container'>
    <div className='img-cont'>
    <div className='left'></div>
    <div className='right'></div>
    </div>
    <div className='card-img-cont'>
      <div className='insight'>
      <div className='card-logo'>
        <img src='/card-logo.svg' alt='logo-img'></img>
      </div>
      <div className='card-front-img'>
        <img src='/bg-card-front.png' alt='front-img'></img>
        <div className='text-img'>
          <h1>{data || "0000 0000 0000 0000"}</h1>
          <div className='card-fl'>
          <h2>{name || "Jane Appleseed"}</h2>
          <h3>{month || "00"}/{year || "00"}</h3>
          </div>
        </div>
      </div>
      </div>
      <div className='back-fl'>
      <div className='card-back-img'>
        <img src='/bg-card-back.png' alt='back-img'></img>
      </div>
      <div className='back-img-text'>
          <p>{cvcnum || "000"}</p>
        </div>
        </div>
    </div>
    <div className='fl'>
      {noshow &&(
    <div className={`card-date-input ${error ? "error" :""}`}>
      <div className='card-name'>
        <p>CARDHOLDER NAME</p>
        <input type='text' alt='name' className='namein' placeholder='e.g. Jane Appleseed' onChange={(e)=>setname(e.target.value)} maxLength={30} style={{border:nameErr ? "1px solid red" : "1px solid gray"}}></input>
       {nameErr &&<p className='name-data'>Can't be blank</p>}
      </div>
      <div className='card-number'>
        <p>CARD NUMBER</p>
        <input type='text' alt='number' className='numin' placeholder='e.g. 1234 5678 9123 0000' onChange={handleChange} maxLength={16} style={{border: cardErr ? "1px solid red" :"1px solid gray"}}></input>
        {cardErr &&<p className='card-data'>Can't be blank</p>}
      </div>
      <div className='exp-fl'>
        <div className='no'>
      <div className='expdate'>
        <p>EXP.DATE (MM/YY)</p>
        <div className='date-fl'>
        <input type='tel' alt='monthin' className='month' placeholder='MM'onChange={(e)=> setmonth(e.target.value)} maxLength={2} style={{border: monthErr ? "1px solid red":"1px solid gray"}}></input>
        <input type='tel' alt='yeain'  className='year'  placeholder='YY' onChange={(e)=> setyear(e.target.value)} maxLength={2} style={{border: yearErr ? "1px solid red":"1px solid gray"}}></input>
      </div>
      </div>
      {monthErr &&(
      <div className='ph'>
        <p className='hello'> Can't be blank</p>
        </div>
      )}
        </div>
      <div className='cvc-name'>
        <p>CVC</p>
        <input type='text' className='cvcin' alt='cvc-number' placeholder='e.g.123' onChange={(e)=> setcvcnum(e.target.value)} maxLength={3} style={{border:cvcErr ? "1px solid red":"1px solid gray"}}></input>
        {cvcErr &&<p className='csv-data'>Can't be blank</p>}
      </div>
      </div>
      <div className='confrim-btn'>
        <button onClick={click}>Confrim</button>
      </div>
    </div>
      )}
    {show &&(
    <div className='thank-box'>
      <div className='thank-img'>
        <img src='/icon-complete.svg' alt='thankyou'></img>
      </div>
      <div className='thank-name'>
        <p className='name'>THANK YOU!</p>
        <p className='dis'>We've added your card details</p>
      </div>
      <div className='continue-btn'>
        <button onClick={noclick}>Countinue</button>
      </div>
    </div>
    )}
    </div>
   </div>
   </div>
  )
}

export default App
