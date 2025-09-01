import React ,{use, useState}from 'react'

export default function UseStateColorPick() {

    const  [color,setColor]=useState("red");
    const colors=[
        {label:"red",value:"red"},
        {label:"green",value:"green"},
        {label:"blue",value:"blue"},
        {label:"yellow",value:"yellow"},

    ];
    const onChangeFun=(e)=>{
        setColor(e.target.value);
    };
    console.log(color,"color");

  return (
    <>
      <select value={color} onChange={onChangeFun}>
        {colors.map((color)=>{
           return <option value={color.value}>{color.label}</option>
        })}
       
      </select>
      <div 
        style={{
            backgroundColor:color,
            width:"100px",
            height:"100px",
            margin:"15px 0 0",
            display:"flex",
            justifyContent:"center",
            alignItems:"center"
        }}></div>
    </>
  )
}
