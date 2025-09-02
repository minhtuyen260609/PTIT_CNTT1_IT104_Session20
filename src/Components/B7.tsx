import { useReducer } from "react";

type Action = { type: "increment" } | { type: "decrement" };

function reducer(state: number, action: Action): number {
  switch (action.type) {
    case "increment":
      return state + 1;
    case "decrement":
      return state - 1;
    default:
      return state;
  }
}

export default function Counter() {
  const [count, dispatch] = useReducer(reducer, 0);

  return (
    <div className="counter">
      <h1 className="count">Số đếm: {count}</h1>
      <div className="buttons">
        <button onClick={() => dispatch({ type: "increment" })}>Tăng</button>
        <button onClick={() => dispatch({ type: "decrement" })}>Giảm</button>
      </div>
    </div>
  );
}
