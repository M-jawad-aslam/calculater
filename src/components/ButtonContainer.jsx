// import styles from "./Button.module.css"


// let ButtonContainer =({onButtonClick})=>{
//     let buttonNames=['c','1','2','+','3','4','-','5','6','*','7','8','/','=','9','0','.'];


//   return <>

//             <div className={styles.container}>
//               {buttonNames.map(buttonName=>
//                 <button className={styles.button} onClick={() => onButtonClick(buttonName)}>{buttonName}</button>
//               )}
//             </div>
//            </>
// }
// export default ButtonContainer;

import styles from "../App.module.css";

function ButtonContainer({ onButtonClick }) {
 const buttons = [
    "C", "⌫", "%", "/",      // top row (clear, backspace, percent, divide)
    "√", "7", "8", "9", "*",  // second row (sqrt + digits)
    "4", "5", "6", "-",       // third row (digits)
    "1", "2", "3", "+",       // fourth row (digits)
    "0", ".", "=",            // last row
  ];

  return (
    <div className={styles.buttonContainer}>
      {buttons.map((btn) => (
        <button
          key={btn}
          className={`${styles.button} ${
            btn === "c"
              ? styles.buttonClear
              : btn === "="
              ? styles.buttonEqual
              : ["/", "*", "-", "+"].includes(btn)
              ? styles.buttonOperator
              : ""
          }`}
          onClick={() => onButtonClick(btn)}
        >
          {btn}
        </button>
      ))}
    </div>
  );
}

export default ButtonContainer;
