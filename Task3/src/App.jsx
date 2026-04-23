import React, { useState } from 'react';

const Message = ({ value }) => {
  if (value === '') return null; 
  const num = Number(value);
  
  if (isNaN(num)) return <p>Это не число!</p>;
  if (num === 0) return <p>Число равно нулю</p>;

  return (
    <p>
      {num > 0 ? "Число больше нуля" : "Число меньше нуля"}
    </p>
  );
};

const InputNumber = () => {
  const [inputValue, setInputValue] = useState('');

  const handleChange = (e) => {
    setInputValue(e.target.value);
  };

  return (
    <div style={{ border: '1px solid #ccc', padding: '10px' }}>
      <h3>Задача 3: InputNumber</h3>
      <input 
        type="number" 
        value={inputValue} 
        onChange={handleChange} 
        placeholder="Введите число"
      />
      <Message value={inputValue} />
    </div>
  );
};

export default InputNumber;