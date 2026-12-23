import { useRef } from "react";

function ChangeInputColor() {
  const inputRef = useRef();

  return (
    <div>
      <input ref={inputRef} />
      <button
        onClick={() => (inputRef.current.style.backgroundColor = "yellow")}
      >
        Change Color
      </button>
    </div>
  );
}

export default ChangeInputColor;