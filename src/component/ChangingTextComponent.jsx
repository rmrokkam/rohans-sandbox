import { useState, useEffect } from "react";
import "./ChangingTextComponent.css";

const ChangingTextComponent = ({ style, TextArr, StaticText, Position }) => { // TextArr: array of strings, StaticText: string, Position: boolean
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const typingSpeed = 90; // Speed of typing
  const pauseTime = 1000; // Pause before deleting

  useEffect(() => {
    let timeout;

    if (!isDeleting && text.length < TextArr[index].length) {
      // Typing effect
      timeout = setTimeout(() => {
        setText(TextArr[index].slice(0, text.length + 1));
      }, typingSpeed);
    } else if (!isDeleting && text.length === TextArr[index].length) {
      // Pause before deleting
      timeout = setTimeout(() => {
        setIsDeleting(true);
      }, pauseTime);
    } else if (isDeleting && text.length > 0) {
      // Deleting effect
      timeout = setTimeout(() => {
        setText(TextArr[index].slice(0, text.length - 1));
      }, typingSpeed / 2);
    } else if (isDeleting && text.length === 0) {
      // Move to next word
      setIsDeleting(false);
      setIndex((prevIndex) => (prevIndex + 1) % TextArr.length);
    }

    return () => clearTimeout(timeout); // Cleanup
  }, [text, isDeleting, index]);

  return (
    <h1 style={style} className="text-white">
      {Position ? (
        <>
          <span>
            {text}
            <span className="cursor-line"></span>
          </span>
          {StaticText}
        </>
      ) : (
        <>
          {StaticText}
          <span>
            {text}
            <span className="cursor-line"></span>
          </span>
        </>
      )}
    </h1>
  );
};

export default ChangingTextComponent;
