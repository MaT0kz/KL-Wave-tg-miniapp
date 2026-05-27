import styles from './CaseContentBlock.module.css'
import { ReactComponent as Circle_Check } from '@assets/images/cases/Circle_Check.svg'

const CaseContentBlock = ({ title, image, description, forWhoText, advantagesItems }) => {

    return (
        <div className={`${styles.contentBlock} ${styles.flex}`}>
            <div className={`${styles.titleBlock} ${styles.flex}`}>
                <h3>{title}</h3>
                {image}
            </div>
            <div className={`${styles.textContentList} ${styles.flex}`}>
                <p className={styles.description}>
                    {description}
                </p>
                <p className={styles.forWhoText}>
                    {forWhoText}
                </p>
            </div>
            <div className={`${styles.advantagesList} ${styles.flex}`}>
                {
                    advantagesItems?.map( (advantage, index) => (
                        <div key={index} className={styles.listItem}>
                            <Circle_Check />
                            <p>{advantage}</p>
                        </div>
                    ))
                }
            </div>
        </div>
    )
}

export default CaseContentBlock