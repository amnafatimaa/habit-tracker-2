import React, { useEffect, useState } from 'react';
import './Darkmode.css';

function Darkmode() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    document.body.className = dark ? 'dark' : 'light';
  }, [dark]);

  return (
    <button onClick={() => setDark(!dark)} className="darkmode-fab">
      <img
        src={
          dark
            ? 'https://openmoji.org/data/color/svg/2600.svg' // Sun
            : 'https://openmoji.org/data/color/svg/1F319.svg' // Moon
        }
        alt="Toggle Mode"
        className="darkmode-icon"
      />
    </button>
  );
}

export default Darkmode;
