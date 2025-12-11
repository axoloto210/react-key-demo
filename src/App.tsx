import { useState } from "react";
import "./App.css";
import { UniqueKeyList } from "./components/UniqueKeyList";
import { IndexKeyList } from "./components/IndexKeyList";
import { EXAMPLE_ARRAY } from "./const";



function App() {
  const [isUniqueKey, setIsUniqueKey] = useState(false);

  const buttonText = isUniqueKey ? "Unique" : "Index";

  const [exampleArray, setExampleArray] = useState(EXAMPLE_ARRAY);

  return (
    <>
      <h1>React Key Demo</h1>
      <button
        onClick={(prev) => {
          setIsUniqueKey(!prev);
        }}
      >
        {buttonText}
      </button>
      {isUniqueKey ? (
        <UniqueKeyList array={exampleArray} />
      ) : (
        <IndexKeyList array={exampleArray} />
      )}
    </>
  );
}

export default App;
