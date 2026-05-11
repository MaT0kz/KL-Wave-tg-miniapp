import styles from "./Modal.module.css";
import { ReactComponent as CloseIcon } from '@assets/svg/close-SM.svg'

const Modal = ({active, onStay, children}) => {
    return (
        <div className={`${styles.overlay} ${active ? styles.active : ""}`} onClick={onStay}>
            <div className={`${styles.modal} ${active ? styles.active : ""}`} onClick={e => e.stopPropagation()}>
                <button className={styles.button} type='button'>
                    <CloseIcon onClick={onStay} />
                </button>
                <div className={styles.content}>{children}</div>
            </div>
        </div>
    );
};

export default Modal;