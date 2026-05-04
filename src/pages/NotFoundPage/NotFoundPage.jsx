import styles from './NotFoundPage.module.css'
import ButtonComponent from "@components/ButtonComponent/ButtonComponent";
import { useNavigate } from "react-router";
import { ROUTER } from "../../utils/router";
import SectionTitle from '@components/SectionTitle/SectionTitle';

const NotFoundPage = () => {
    const navigate = useNavigate();

    const handleClick = () => {
        navigate(`/${ROUTER.INDEX.path}`, { replace: true });
    };

    return (
        <div className={styles.notFoundPage}>
            <SectionTitle
                title={'Страница не найдена'}
            ></SectionTitle>
            <ButtonComponent
                isWidthGriddy={true}
                isContentCentered={true}
                isSecondStyleUsed={true}
                onClick={handleClick}
            >
                На главную
            </ButtonComponent>

        </div>
    )
}

export default NotFoundPage