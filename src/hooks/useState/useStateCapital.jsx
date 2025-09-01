import React, {useState } from 'react'
export default function UseStateCapital(){

 const [country,setCountry]=useState("India");
 const countries=[
    {name:"India",capital:"New Delhi"},
    { name: "USA", capital: "Washington, D.C." },
    { name: "France", capital: "Paris" },
    { name: "Japan", capital: "Tokyo" },
    { name: "Australia", capital: "Canberra" },
  ];
 const onChangeFun=(e)=>{
    setCountry(e.target.value);
 };
 const selectedCountry = countries.find((c) => c.name === country);
 
 return (
    <>
      <div>
        <div style={{ padding: "20px", fontFamily: "Arial" }}>
      {/* Dropdown for countries */}
      <select value={country} onChange={onChangeFun}>
        {countries.map((country) => {
          return  <option capital={country.value}>
            {country.name}
          </option>
        })}
      </select>

      { <h3 style={{ marginTop: "20px" }}>
        Capital of {country}:{" "} </h3>}
       <p style={{ color: "red" }}>{selectedCountry.capital}</p>
       
    </div>
      </div>

      </>
    )
  }

