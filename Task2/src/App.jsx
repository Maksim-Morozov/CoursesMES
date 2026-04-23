import React from 'react';
import ExpandableText from './ExpandableText';

function App() {
  const myText = 'Первое предложение. Второе предложение. Третье предложение. Четвёртое предложение.';

  return (
    <div>
      <h1>Мой компонент</h1>
      <ExpandableText text={myText} />
    </div>
  );
}

export default App;