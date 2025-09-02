import { act, useState } from "react";
import styles from "./App.module.css";
import Buttons from "./components/Buttons";
import Display from "./components/Display";
import "./App.css";
import Message from "./components/Message";
function App(){
  let [activeVal, setState] = useState("");
  //whenever state is getting changed the component will repaint-again!
  const onButtonClick = (item) => {
    if(item === '='){
      const newVal = eval(activeVal);
      setState(newVal);
    }
    else if(item ==='c'){
      const newVal = "";
      setState(newVal);
    }
    else{
      const newVal = activeVal + item;
      setState(newVal);
    }
  }
  return (
    <center>
      <h1 className={styles.heading}>Calculator</h1>
   <center className={styles.calculator}>
    <Display display={activeVal}></Display>
    <Buttons onButtonClick={onButtonClick}></Buttons>
    <Message></Message>
   </center>
   </center>
  );
}
export default App;