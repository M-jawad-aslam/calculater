import styles from "./App.module.css";
import Display from "./components/display";
import ButtonContainer from "./components/ButtonContainer";
import { useState } from "react";



function App() {

    let [CalVal,setCalVal]=useState("");
    let onClickButton=(buttonText)=>{
      if(buttonText === "C"){
        setCalVal("");
      }
      else if (buttonText === "⌫") {
      setCalVal(CalVal.slice(0, -1)); // remove last character
    }
      else if (buttonText === '='){
        let result =eval(CalVal);
        setCalVal(result);
      }else if (buttonText === "√") {
        let result = Math.sqrt(eval(CalVal));
        setCalVal(result.toString());
    }
    else if (buttonText === "%") {
        let result = eval(CalVal) / 100;
        setCalVal(result.toString());
    }
      else{
        let newDisplayValue =CalVal+buttonText;
        setCalVal(newDisplayValue);
      }
    };
  return (
    <div className={styles.calcultor}>
      <Display jawad={CalVal}></Display>
      <ButtonContainer  onButtonClick={onClickButton}></ButtonContainer>
    </div>
  )
}

export default App
