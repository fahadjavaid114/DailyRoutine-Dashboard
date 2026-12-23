import { useRef } from "react";

function ChangeInputColor() {
  const inputRef = useRef<HTMLInputElement>(null);

  return (
    <div>
      <input ref={inputRef} aria-label="Color demo input" />
      <button
        onClick={() => { if (inputRef.current) inputRef.current.style.backgroundColor = "yellow"; }}
      >
        Change Color
      </button>
    </div>
  );
}

export default ChangeInputColor;