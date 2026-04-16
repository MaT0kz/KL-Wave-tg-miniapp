import styles from "./WhatYouGet.module.css";

export const WhatYouGet = ({cards=[]}) => {

  return (
    <div className={styles.container}>
        <h2 className={styles.title}>Что вы получаете?</h2>

        {cards.map((card, index) => (
            <div key={index} className={styles.card}>
            <div className={styles.iconContainer}>
                <img
                className={styles.image}
                src={card.image}
                alt={card.alt || "Изображение к карточке"}
                />
            </div>
            <div className={styles.cardContent}>
                <h3 className={styles.cardTitle}>{card.title}</h3>
                <p className={styles.cardText}>{card.description}</p>
            </div>
            </div>
        ))}
    </div>
  );
};