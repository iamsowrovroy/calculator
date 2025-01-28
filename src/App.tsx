import React, { useState, useEffect } from "react";
import "./App.css";

const App = () => {
  const [input, setInput] = useState(""); // Input field value
  const [output, setOutput] = useState(""); // Output field value
  const [isDegree, setIsDegree] = useState(true); // Flag to track if the angle is in degrees

  // Function to handle button click
  const handleButtonClick = (value) => {
    setInput((prevInput) => prevInput + value);
  };

  // Function to calculate the result
  const handleCalculate = () => {
    try {
      // Sanitize input for supported functions
      let sanitizedInput = input
        .replace(/sin\(/g, "Math.sin(")
        .replace(/cos\(/g, "Math.cos(")
        .replace(/tan\(/g, "Math.tan(")
        .replace(/log\(/g, "Math.log10(")
        .replace(/ln\(/g, "Math.log(")
        .replace(/sqrt\(/g, "Math.sqrt(")
        .replace(/π/g, Math.PI)
        .replace(/rad/g, "* (Math.PI / 180)") // Handling rad to degree conversion
        .replace(/deg/g, "* (180 / Math.PI)"); // Handling deg to rad conversion

      // Handle power operator (^)
      sanitizedInput = sanitizedInput.replace(/\^/g, "**");

      // Automatically close unclosed parentheses
      if (sanitizedInput.match(/\($/)) {
        sanitizedInput += ")";
      }

      const result = eval(sanitizedInput).toString(); // Evaluate the expression
      setOutput(result);
    } catch {
      setOutput("Error");
    }
  };

  // Function to clear the input and output
  const handleClear = () => {
    setInput("");
    setOutput("");
  };

  // Function to handle key press for keyboard input
  const handleKeyPress = (event) => {
    const key = event.key;

    if (/[0-9+\-*/().^]/.test(key)) {
      handleButtonClick(key);
    }
    if (key === "Enter") {
      handleCalculate();
    }
    if (key === "Escape") {
      handleClear();
    }
  };

  // Effect hook to handle keyboard inputs
  useEffect(() => {
    window.addEventListener("keydown", handleKeyPress);
    return () => {
      window.removeEventListener("keydown", handleKeyPress);
    };
  }, []);

  // Function to handle the conversion between rad and deg
  const handleRadDegToggle = () => {
    setIsDegree(!isDegree); // Toggle the angle mode
  };

  // Function for Factorial
  const handleFactorial = () => {
    try {
      const num = parseInt(input, 10);
      if (num < 0 || isNaN(num)) {
        setOutput("Error");
      } else {
        const fact = (n) => (n <= 1 ? 1 : n * fact(n - 1));
        setOutput(fact(num).toString());
      }
    } catch {
      setOutput("Error");
    }
  };

  // Function to handle rad/deg conversion for sin, cos, tan
  const handleTrigFunction = (fn) => {
    let radInput = input;
    if (isDegree) {
      // Convert the degree input to radians
      radInput = input.replace(/sin\(([^)]+)\)/g, (match, p1) => `sin(${(parseFloat(p1) * Math.PI) / 180})`);
      radInput = radInput.replace(/cos\(([^)]+)\)/g, (match, p1) => `cos(${(parseFloat(p1) * Math.PI) / 180})`);
      radInput = radInput.replace(/tan\(([^)]+)\)/g, (match, p1) => `tan(${(parseFloat(p1) * Math.PI) / 180})`);
    }
    setInput(radInput); // Set the updated input
    handleButtonClick(fn); // Call the trigonometric function
  };

  return (
    <div className="calculator">
      <div className="input">{input || "0"}</div>
      <div className="output">{output || "Result"}</div>

      {/* Scientific Buttons */}
      <div className="scientific-buttons">
        <button onClick={() => handleTrigFunction("sin(")}>sin</button>
        <button onClick={() => handleTrigFunction("cos(")}>cos</button>
        <button onClick={() => handleTrigFunction("tan(")}>tan</button>
        <button onClick={() => handleButtonClick("log(")}>log</button>
        <button onClick={() => handleButtonClick("ln(")}>ln</button>
        <button onClick={() => handleButtonClick("sqrt(")}>√</button>
        <button onClick={() => handleButtonClick("^")}>^</button> {/* Only show ^ */}
        <button onClick={() => handleButtonClick("π")}>π</button>
        <button onClick={handleRadDegToggle}>{isDegree ? "rad" : "deg"}</button>
        <button onClick={handleFactorial}>fact</button>
      </div>

      {/* Numeric and Operator Buttons */}
      <div className="buttons">
        <button onClick={() => handleButtonClick("(")}>(</button>
        <button onClick={() => handleButtonClick(")")}>)</button>
        <button onClick={() => handleButtonClick("7")}>7</button>
        <button onClick={() => handleButtonClick("8")}>8</button>
        <button onClick={() => handleButtonClick("9")}>9</button>
        <button onClick={() => handleButtonClick("/")}>/</button>

        <button onClick={() => handleButtonClick("4")}>4</button>
        <button onClick={() => handleButtonClick("5")}>5</button>
        <button onClick={() => handleButtonClick("6")}>6</button>
        <button onClick={() => handleButtonClick("*")}>*</button>

        <button onClick={() => handleButtonClick("1")}>1</button>
        <button onClick={() => handleButtonClick("2")}>2</button>
        <button onClick={() => handleButtonClick("3")}>3</button>
        <button onClick={() => handleButtonClick("-")}>-</button>

        <button onClick={() => handleButtonClick("0")}>0</button>
        <button onClick={() => handleButtonClick(".")}>.</button>
        <button onClick={() => handleButtonClick("+")}>+</button>
      </div>

      {/* Bottom Buttons */}
      <div className="bottom-buttons">
        <button onClick={handleClear} className="clear">
          C
        </button>
        <button onClick={handleCalculate} className="equal">
          =
        </button>
      </div>
    </div>
  );
};

export default App;
