import React, { useState } from 'react'
export default function  UseStateLight(){
    const [isOn,setIsOn]=useState(false);
    const toggleBulb=()=>{
        setIsOn(!isOn);
    };
  
    return (
        <>
        <div style={{ textAlign: "center", marginTop: "50px" }}>
      <img
        src={
          isOn
            ? "/lightOn.jpg"
            : "/lightOff.jpg"
        }
        alt="bulb"
        style={{ width: "150px", height: "220px" }}
      />

      <div>
        <button
          onClick={toggleBulb}
          style={{
            marginTop: "20px",
            padding: "10px 20px",
            fontSize: "16px",
            cursor: "pointer",
          }}
        >
          {isOn ? "Turn OFF" : "Turn ON"}
        </button>
      </div>
    </div>
    </>
  );
    
}

