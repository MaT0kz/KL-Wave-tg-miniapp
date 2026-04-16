import styles from "./Features.module.css";
import { ReactComponent as SquareHelp } from '@assets/images/main/square-help.svg'
import { ReactComponent as ListChecklist } from '@assets/images/main/list-checklist.svg'
import { ReactComponent as FiRrTarget } from '@assets/images/main/fi-rr-target.svg'
import { ReactComponent as UserGroup } from '@assets/images/main/user-group.svg'
import { ReactComponent as Check } from '@assets/images/main/check.svg'
import { ReactComponent as ChatCircleAdd } from '@assets/images/main/chat-circle-add.svg'


export const Features = ({featuresText, checklistItems=[], checklistItems2=[], tagsListItems=[]}) => {

  return (
    <div className={styles.container}>
        <div className={styles.card}>
            <div className={styles.cardIconContainer}>
                <SquareHelp className={styles.cardIcon} />
            </div>
            <div className={styles.cardContent}>
                <h3 className={styles.cardTitle}>Что это?</h3>
                <p className={styles.cardText}>{featuresText}</p>
            </div>
        </div>

        <div className={styles.card}>
            <div className={styles.cardIconContainer}>
                <ListChecklist className={styles.cardIcon} />
            </div>
            <div className={styles.cardContent}>
                <h3 className={styles.cardTitle}>Что входит?</h3>
                <ul className={styles.checklist}>
                    {checklistItems.map((item, index) => (
                        <li key={index}>
                            <Check className={styles.icon} height={8} width={12} />
                            {item}
                        </li>
                    ))}
                </ul>
            </div>
        </div>

        <div className={styles.card}>
            <div className={styles.cardIconContainer}>
                <FiRrTarget className={styles.cardIcon} fill="var(--br-primary)" />
            </div>
            <div className={styles.cardContent}>
                <h3 className={styles.cardTitle}>Какие задачи решаем?</h3>
                <ul className={styles.checklist}>
                    {checklistItems2.map((item, index) => (
                        <li key={index}>
                            <ChatCircleAdd className={styles.icon} height={18} width={18} />
                            {item}
                        </li>
                    ))}
                </ul>
            </div>
        </div>

        <div className={styles.card}>
            <div className={styles.cardIconContainer}>
                <UserGroup className={styles.cardIcon} />
            </div>
            <div className={styles.cardContent}>
                <h3 className={styles.cardTitle}>Для кого подходит?</h3>
                <ul className={styles.tagsList}>
                    {tagsListItems.map((item, index) => (
                        <li key={index} className={styles.tag}>
                            {item}
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    </div>
  );
};