import React, { useState } from 'react';

function ColorChanger() {
  const colors = ['red', 'orange', 'yellow', 'green', 'blue', 'indigo', 'violet'];
  const [index, setIndex] = useState(0);

  const handleClick = () => {
    setIndex((index + 1) % colors.length); 
  };

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
        <div
        style={{
          width: '150px',
          height: '150px',
          borderRadius: '50%',
          backgroundColor: colors[index],
          margin: '0 auto 20px',
          border: '2px solid #333'
        }}
      ></div>

      <button
        onClick={handleClick}
        style={{
          padding: '10px 20px',
          fontSize: '16px',
          cursor: 'pointer',
          border: 'none',
          borderRadius: '5px',
          backgroundColor: '#444',
          color: 'white'
        }}
      >
        Change Color
      </button>
    </div>
  );
}

export default ColorChanger;
