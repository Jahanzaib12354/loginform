import React from 'react';

type ButtonProps = {
  text1?: string;
  name1?: string;
  color1?: string;
};

const ButtonComponent: React.FC<ButtonProps> = ({ text1, name1, color1 }) => {
  return (
    <div>
      
      <button style={{ backgroundColor: color1, color: 'white', marginRight: '10px', }}>
        {text1} <br /> {name1}
      </button>
    </div>
  );
};

export default ButtonComponent;