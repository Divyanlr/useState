import { useEffect, useState } from "react";

const Setstate = () => {
  const myFunction = () => {
    console.log("Assuming some big calculations happend!!");
    return 10;
  };

  const [state, setState] = useState(() => ({
    person1: "Megha",
    person2: "Seetha",
    count: myFunction(),
  }));

  const handleClick = () => {
    setState((e) => ({ ...e, count: e.count + 5 }));
    console.log(state.count);
  };

  return (
    <>
      <p className="Setstate">Increment: {state.count}</p>
      <button onClick={handleClick}> Click me!</button>
    </>
  );
};
export default Setstate;
