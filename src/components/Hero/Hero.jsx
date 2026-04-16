import styles from "./Hero.module.css";

export const Hero = ({heroTitle, image}) => {

  return (
    <div className={styles.container}>
        <div className={styles.imgContainer}>
            <img
              className={styles.image}
              src={image}
              alt="Изображение к карточке"
            />
        </div>
        <h1 className={styles.title}>{heroTitle}</h1>
    </div>
  );
};