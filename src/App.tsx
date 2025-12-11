import { useState } from "react";
import "./App.css";
import { UniqueKeyList } from "./components/UniqueKeyList";
import { IndexKeyList } from "./components/IndexKeyList";
import { EXAMPLE_ARRAY } from "./const";

function App() {
  const [isUniqueKey, setIsUniqueKey] = useState(false);
  const [exampleArray, setExampleArray] = useState(EXAMPLE_ARRAY);

  const buttonText = isUniqueKey ? "Unique Key" : "Index Key";

  const addItemToStart = () => {
    setExampleArray((prev) => [
      { id: Date.now(), name: `New Item ${Date.now()}` },
      ...prev,
    ]);
  };

  return (
    <>
      <h1>React Key Demo</h1>
      <div style={{ marginBottom: "20px" }}>
        <p>配列アイテム数: {exampleArray.length}</p>
        <p>現在のキー: <strong>{buttonText}</strong></p>
        <div style={{ display: "flex", gap: "10px", marginBottom: "10px" }}>
          <button onClick={() => setIsUniqueKey(!isUniqueKey)}>
            切り替え: {buttonText}
          </button>
          <button onClick={addItemToStart}>先頭に要素を追加</button>
        </div>
      </div>
      <div style={{ maxHeight: "400px", overflow: "auto" }}>
        {isUniqueKey ? (
          <UniqueKeyList array={exampleArray} />
        ) : (
          <IndexKeyList array={exampleArray} />
        )}
      </div>
    </>
  );
}

export default App;
