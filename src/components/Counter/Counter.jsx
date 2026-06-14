import styles from './Counter.module.css'

const Counter = ({ value = 1, onMinusClick, onPlusClick, className, isActive }) => {

    return (
        <div className={`${styles.counterBody} ${className} ${ isActive && styles.active}`}>
            <button onClick={(e) => {
                e.stopPropagation();
                onMinusClick()
            }
            }>-</button>
            <p>{value}</p>
            <button onClick={
                (e) => {
                e.stopPropagation();
                onPlusClick()
            }
            }>+</button>
        </div>
    );
};

export default Counter