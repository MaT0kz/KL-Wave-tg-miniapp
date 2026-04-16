import styles from "./SvgTemplate.module.css";

const SvgTemplate = ({ children, className = "" }) => {
    return <div className={`${className} ${styles.wrapper}`}>{children}</div>;
};

export default SvgTemplate;
