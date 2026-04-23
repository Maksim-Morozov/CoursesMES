import React, { useState } from 'react';

function ExpandableText({ text }) {
  const [showFull, setShowFull] = useState(false);

  let firstSentence = text.split('.')[0] + '.';

  let displayedText;
  if (showFull) {
    displayedText = text;      
  } else {
    displayedText = firstSentence; 
  }

  let buttonLabel;
  if (showFull) {
    buttonLabel = 'Скрыть';
  } else {
    buttonLabel = 'Показать подробнее';
  }

  function handleClick() {
    setShowFull(!showFull);
  }

  return (
    <div style={{ margin: '20px' }}>
      <p>{displayedText}</p>
      <button onClick={handleClick}>
        {buttonLabel}
      </button>
    </div>
  );
}

export default ExpandableText;