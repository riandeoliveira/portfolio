import React, { useEffect } from 'react';

export const CatOverlay = () => {
  useEffect(() => {
    const cats = ['🐈', '🐈‍⬛', '😺', '😸', '😹', '😻', '😼', '😽', '🙀', '😿', '😾'];
    const createCat = () => {
      const cat = document.createElement('div');
      cat.innerText = cats[Math.floor(Math.random() * cats.length)];
      cat.style.position = 'fixed';
      cat.style.fontSize = '3rem';
      cat.style.top = `${Math.random() * 100}vh`;
      cat.style.left = `${Math.random() * 100}vw`;
      cat.style.zIndex = '9999';
      cat.style.transition = 'all 1s';
      document.body.appendChild(cat);
      setTimeout(() => {
        cat.style.top = `${Math.random() * 100}vh`;
        cat.style.left = `${Math.random() * 100}vw`;
      }, 100);
      setTimeout(() => cat.remove(), 3000);
    };
    const interval = setInterval(createCat, 500);
    return () => clearInterval(interval);
  }, []);

  return null;
};
