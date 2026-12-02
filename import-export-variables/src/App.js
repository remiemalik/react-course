import { useState } from "react";
import "./styles.css";

import { firstname, lastname } from "./Util.js";
import * as Util from "./Util.js";
import myDefaultValue from "./Util.js";

const content = [
  [
    "React is extremely popular",
    "It makes building complex, interactive UIs a breeze",
    "It's powerful & flexible",
    "It has a very active and versatile ecosystem",
  ],
  ["Components, JSX & Props", "State", "Hooks (e.g., useEffect())", "Dynamic rendering"],
  ["Official web page (react.dev)", "Next.js (Fullstack framework)", "React Native (build native mobile apps with React)"],
];

// printName("Remie");
// printName();

// console.log(30/3);

// const greeting1 = createGreeting("Leon");
// console.log(greeting1);

// const greeting2 = createGreeting("Rick", "Hello, whats up?");
// console.log(greeting2);

// wordt alleen aangeroepen vanuit een andere klasse
// export default function(){
//   console.log("anoniem")
// }

// export default () =>{
//   console.log("anoniem");
// }

// single parameter
// export default userName =>{
//   console.log("anoniem");
// }

// multiple parameter
export default (userName, age) =>{
  console.log("anoniem");
}

//use return
const multiplyBy10 = number => {
  return number * 10;
};

console.log(multiplyBy10(5)); // 50

// ommit function name on return
const multiplyBy20 = number => number * 20;
console.log(multiplyBy20(100));

const objectTest = number => ({ age: number });
console.log(objectTest(12));



function printName(userName = "persoon"){
  console.log("Hello " + userName + "!");
}

function createGreeting(userName, message = "Hello"){
  return "Hi i am " + userName + " . " + message; 
}

function getFirstSentence(){
  return "Hello this method returns a name value";
}

export  function App() {
  const [activeContentIndex, setActiveContentIndex] = useState(0);

  return (
    <div>
      <header>
        <img src="react-logo-xs.png" alt="React logo" />
        <div>
          <h1>React.js {myDefaultValue}</h1>
          <p>i.e., using the React library for rendering the UI</p>
        </div>
      </header>

      <div id="tabs">
        <menu>
          <button className={activeContentIndex === 0 ? "active" : ""} onClick={() => setActiveContentIndex(0)}>
            Why React? {Util.firstname} {Util.lastname}
          </button>
          <button className={activeContentIndex === 1 ? "active" : ""} onClick={() => setActiveContentIndex(1)}>
            Core Features
          </button>
          <button className={activeContentIndex === 2 ? "active" : ""} onClick={() => setActiveContentIndex(2)}>
            Related Resources
          </button>
        </menu>
        <div id="tab-content">
          <ul>
            {content[activeContentIndex].map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
