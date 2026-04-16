import styles from "./SectionTitle.module.css";

/**
 * Компонент заголовка секции (SectionTitle)
 *
 * @param {Object} props - Свойства компонента
 * @param {boolean} props.title - Название секции
 */
const SectionTitle = ({ title, className = "" }) => {
    return (
        <div className={`${className} ${styles.wrapper}`}>
            <h2>{title}</h2>
        </div>
    );
};

export default SectionTitle;
