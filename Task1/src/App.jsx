import React, { useRef } from 'react';

const UncontrolledForm = () => {
  const inputRef = useRef(null);

  const handleSubmit = (event) => {
    event.preventDefault();
    console.log("Значение из input:", inputRef.current.value);
  };

  return (
    <form onSubmit={handleSubmit} style={{ border: '1px solid #ccc', padding: '10px', marginBottom: '20px' }}>
      <h3>Задача 1: useRef Form</h3>
      <input 
        type="text" 
        ref={inputRef} 
        placeholder="Введите что-нибудь..." 
      />
      <button type="submit">Вывести в консоль</button>
    </form>
  );
};

export default UncontrolledForm;