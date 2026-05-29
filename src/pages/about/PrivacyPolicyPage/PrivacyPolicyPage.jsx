import styles from './PrivacyPolicyPage.module.css'
import { ReactComponent as File } from '@assets/images/aboutUs/File.svg';
import { ReactComponent as Back_Arrow } from '@assets/images/cases/Back_Arrow.svg'
import { useNavigate } from 'react-router'
import { Link } from 'react-router'

const PrivacyPolicyPage = () => {
    const navigate = useNavigate();

    return (
        <div className={styles.container}>
            <div className={styles.contentBlock}>
                <div className={styles.mainTitle}>
                    <Link onClick={() => navigate(-1)}>
                        <Back_Arrow />
                    </Link>
                    <h2>Политика обработки персональных данных</h2>
                </div>
                <div className={styles.order}>
                    <p>Утверждена приказом KLWave  № 733</p>
                    <a href='#' className={styles.orderLink} download>
                        <File />
                        <p>Документ</p>
                    </a>
                </div>
            </div>
            <div className={styles.contentBlock}>
                <div className={styles.numericTitle}>
                    <span>1.</span>
                    <h3>Назначение и область действия</h3>
                </div>
                <div>
                    <p>1.1. Настоящая Политика обработки персональных данных (далее — Политика) определяет цели, принципы и условия обработки персональных данных, а также меры по обеспечению безопасности персональных данных в ООО «KLWave» (далее — Оператор).</p>
                    <p>1.2. Политика распространяется на все персональные данные, обрабатываемые Оператором в рамках использования сайта и предоставления услуг.</p>
                    <p>1.3. Политика разработана в соответствии с требованиями законодательства Российской Федерации в области персональных данных.</p>
                </div>
            </div>
            <div className={styles.contentBlock}>
                <div className={styles.numericTitle}>
                    <span>2.</span>
                    <h3>Термины и определения</h3>
                </div>
                <div>
                    <p>2.1. Персональные данные — любая информация, относящаяся к прямо или косвенно определённому физическому лицу.</p>
                    <p>2.2. Обработка персональных данных — любое действие (операция) или совокупность действий, совершаемых с использованием средств автоматизации или без их использования.</p>
                    <p>2.3. Оператор — ООО «KLWave», самостоятельно или совместно с другими лицами организующее обработку персональных данных.</p>
                </div>
            </div>
            <div className={styles.contentBlock}>
                <div className={styles.numericTitle}>
                    <span>3.</span>
                    <h3>Цели обработки персональных данных</h3>
                </div>
                <div className={styles.pointsList}>
                    <p>
                        3.1. Оператор осуществляет обработку персональных данных в следующих целях:
                    </p>
                    <ul>
                        <li>регистрация и идентификация пользователей</li>
                        <li>обработка заявок и обращений</li>
                        <li>предоставление услуг и выполнение обязательств перед пользователями</li>
                        <li>информирование пользователей о продуктах и услугах</li>
                        <li>улучшение качества работы сайта и сервисов.</li>
                    </ul>
                </div>
            </div>
            <div className={styles.contentBlock}>
                <div className={styles.numericTitle}>
                    <span>4.</span>
                    <h3>Состав обрабатываемых персональных данных</h3>
                </div>
                <div className={styles.pointsList}>
                    <p>
                        4.1. Оператор может обрабатывать следующие категории персональных данных:
                    </p>
                    <ul>
                        <li>фамилия, имя</li>
                        <li>контактный номер телефона</li>
                        <li>адрес электронной почты</li>
                        <li>иные сведения, предоставленные пользователем</li>
                    </ul>
                </div>
            </div>
            <div className={styles.contentBlock}>
                <div className={styles.numericTitle}>
                    <span>5.</span>
                    <h3>Правовые основания обработки</h3>
                </div>
                <div className={styles.pointsList}>
                    <p>
                        5.1. Обработка персональных данных осуществляется на основании:
                    </p>
                    <ul>
                        <li>согласия субъекта персональных данных</li>
                        <li>заключения и исполнения договоров</li>
                        <li>требований законодательства Российской Федерации</li>
                    </ul>
                </div>
            </div>
            <div className={styles.contentBlock}>
                <div className={styles.numericTitle}>
                    <span>6.</span>
                    <h3>Условия обработки персональных данных</h3>
                </div>
                <div className={styles.pointsList}>
                    <p>
                        6.1. Обработка персональных данных осуществляется с соблюдением принципов:
                    </p>
                    <ul>
                        <li>законности и справедливости</li>
                        <li>ограничения обработки достижением конкретных целей</li>
                        <li>недопущения избыточности</li>
                    </ul>
                    <p>
                        6.2. Оператор принимает необходимые правовые, организационные и технические меры для защиты персональных данных.
                    </p>
                </div>
            </div>
            <div className={styles.contentBlock}>
                <div className={styles.numericTitle}>
                    <span>7.</span>
                    <h3>Передача персональных данных третьим лицам</h3>
                </div>
                <div className={styles.pointsList}>
                    <p>
                        7.1. Оператор вправе передавать персональные данные третьим лицам в следующих случаях:
                    </p>
                    <ul>
                        <li>при наличии согласия пользователя</li>
                        <li>в рамках исполнения договора</li>
                        <li>по требованию законодательства</li>
                    </ul>
                </div>
            </div>
            <div className={styles.contentBlock}>
                <div className={styles.numericTitle}>
                    <span>8.</span>
                    <h3>Сроки хранения персональных данных</h3>
                </div>
                <div className={styles.pointsList}>
                    <p>
                        8.1. Персональные данные хранятся не дольше, чем это необходимо для целей их обработки.
                    </p>
                    <p>
                        8.2. По достижении целей обработки персональные данные подлежат уничтожению либо обезличиванию.
                    </p>
                </div>
            </div>
            <div className={styles.contentBlock}>
                <div className={styles.numericTitle}>
                    <span>9.</span>
                    <h3>Права субъекта персональных данных</h3>
                </div>
                <div className={styles.pointsList}>
                    <p>
                        9.1. Пользователь имеет право:
                    </p>
                    <ul>
                        <li>получать информацию об обработке своих персональных данных</li>
                        <li>требовать уточнения, блокирования или уничтожения данных</li>
                        <li>отзывать согласие на обработку персональных данных</li>
                    </ul>
                </div>
            </div>
            <div className={styles.contentBlock}>
                <div className={styles.numericTitle}>
                    <span>10.</span>
                    <h3>Обеспечение безопасности персональных данных</h3>
                </div>
                <div className={styles.pointsList}>
                    <p>
                        10.1. Оператор принимает необходимые меры для защиты персональных данных, включая:
                    </p>
                    <ul>
                        <li>ограничение доступа к данным</li>
                        <li>использование средств защиты информации</li>
                        <li>контроль и аудит процессов обработки</li>
                    </ul>
                </div>
            </div>
            <div className={styles.contentBlock}>
                <div className={styles.numericTitle}>
                    <span>11.</span>
                    <h3>Заключительные положения</h3>
                </div>
                <div className={styles.pointsList}>
                    <p>
                        11.1. Оператор имеет право вносить изменения в настоящую Политику.
                    </p>
                    <p>
                        11.2. Актуальная версия Политики размещается на сайте.
                    </p>
                </div>
            </div>
        </div>
    )
}

export default PrivacyPolicyPage