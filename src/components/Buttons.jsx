import styles from "./Buttons.module.css";
import "bootstrap/dist/css/bootstrap.min.css";
function Buttons({onButtonClick}){
    const btnNames = ['c','1','2','3','4','5','6','7','8','9','0','+','/','-','*','.','='];
    return(
    <div className={styles.btnContainer}>
        {btnNames.map((item) => 
        <button className={styles.button}
        onClick={() => onButtonClick(item)}
        >{item}</button>
        )}
    </div> 
    );
}

export default Buttons;