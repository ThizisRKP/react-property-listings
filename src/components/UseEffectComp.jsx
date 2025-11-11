import { doc } from 'prettier';
import { useEffect, useState } from 'react';

const UseEffectComp = () => {
  const [count, setCount] = useState(0);
  const [name, setName] = useState('bro');

  const increment = () => {
    setCount(count + 1);
  };

  const changeName = () => {
    setName('hi man');
  };

  useEffect(() => {
    document.title = `count ${count}`;
    console.log(count);
  }, [count]);

  // no or empty dependency = whenever the component re render due to any state change useEffect code will run

  // empty dependency array = only run the code inside useEffect during initial mount

  //array with state name, example: [count] or [name] or [any state value] the code  inside useEffect run when that state value changes

  return (
    <div>
      <div>count : {count}</div>
      <h2>{name}</h2>
      <button onClick={increment}>increment</button> <br />
      <button onClick={changeName}>change name</button>
    </div>
  );
};

export default UseEffectComp;
