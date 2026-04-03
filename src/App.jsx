import { useState } from "react";
import Count from "./Components/Count";
import CountButtons from "./Components/CountButton";
import Reset from "./Components/Reset";
import Title from "./Components/Title";

export default function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <main>
        <div className="card">
          <Title />
          <Count count={count} />
          <Reset setCount={setCount} />

          <CountButtons setCount={setCount} count={count} />
        </div>
      </main>
    </>
  );
}
