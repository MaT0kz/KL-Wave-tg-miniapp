import styles from './FAQPage.module.css'
import { ReactComponent as Back_Arrow } from '@assets/images/cases/Back_Arrow.svg'
import { ReactComponent as Circle_Help } from '@assets/images/aboutUs/Circle_Help.svg'
import { Link } from 'react-router'
import { useNavigate } from 'react-router'
import AccordionCard from '@components/AccordionCard/AccordionCard'

const FAQPage = () => {
    const navigate = useNavigate();

    return (
        <div className={styles.container}>
            <div className={styles.contentBlock}>
                <div className={styles.mainTitle}>
                    <Link onClick={() => navigate(-1)}>
                        <Back_Arrow />
                    </Link>
                    <h2>Часто задаваемые вопросы</h2>
                </div>
            </div>
            <p>
                Здесь собраны ответы на самые популярные вопросы о наших услугах, работе сервиса и сотрудничества с нашей компанией.
            </p>
            <div className={styles.contentBlock}>
                <AccordionCard
                    icon={<Circle_Help />}
                    title={'Чем занимается KLWave?'}
                    fullWidth={true}
                >
                    <p>
                        KLWave занимается разработкой решений для автоматизации бизнеса. Мы создаём веб-сервисы, MiniApp, Telegram-ботов, системы аналитики, биометрические модули, а также внедряем технологии искусственного интеллекта и компьютерного зрения.
                    </p>
                </AccordionCard>
                <AccordionCard
                    icon={<Circle_Help />}
                    title={'С какими сферами вы работаете?'}
                    fullWidth={true}
                >
                    <div className={styles.pointsList}>
                        <p>
                            Мы специализируемся на:
                        </p>
                        <ul>
                            <li>строительных компаниях</li>
                            <li>логистике</li>
                            <li>вендинге</li>
                            <li>автоматизации внутренних бизнес-процессов</li>
                        </ul>
                    </div>
                </AccordionCard>
                <AccordionCard
                    icon={<Circle_Help />}
                    title={'Какие услуги вы предоставляете?'}
                    fullWidth={true}
                >
                    <div className={styles.pointsList}>
                        <p>
                            Мы предоставляем:
                        </p>
                        <ul>
                            <li>аудит бизнес-процессов</li>
                            <li>разработку программного обеспечения</li>
                            <li>внедрение AI и LLM</li>
                            <li>создание Telegram MiniApp</li>
                            <li>разработку CRM и веб-сервисов</li>
                            <li>техническую поддержку и сопровождение</li>
                        </ul>
                    </div>
                </AccordionCard>
                <AccordionCard
                    icon={<Circle_Help />}
                    title={'Сколько времени занимает разработка?'}
                    fullWidth={true}
                >
                    <p>
                        Сроки зависят от сложности проекта. Небольшие сервисы и MVP могут быть готовы за 2–4 недели, крупные системы — от нескольких месяцев.
                    </p>
                </AccordionCard>
                <AccordionCard
                    icon={<Circle_Help />}
                    title={'Вы работаете только с крупным бизнесом?'}
                    fullWidth={true}
                >
                    <p>
                        Нет. Мы сотрудничаем как со средним бизнесом, так и с крупными компаниями. Для каждого проекта подбирается индивидуальное решение.
                    </p>
                </AccordionCard>
                <AccordionCard
                    icon={<Circle_Help />}
                    title={'Можно ли заказать только аудит или консультацию?'}
                    fullWidth={true}
                >
                    <p>
                        Да. Мы можем провести аудит текущих процессов, выявить проблемные места и предложить варианты автоматизации без полной разработки системы.
                    </p>
                </AccordionCard>
                <AccordionCard
                    icon={<Circle_Help />}
                    title={'Какие технологии вы используете?'}
                    fullWidth={true}
                >
                    <div className={styles.pointsList}>
                        <p>
                            Мы работаем с современными технологиями:
                        </p>
                        <ul>
                            <li>Python</li>
                            <li>JavaScript / TypeScript</li>
                            <li>Telegram API</li>
                            <li>LLM и AI-модели</li>
                            <li>компьютерное зрение</li>
                            <li>облачные сервисы и веб-платформы</li>
                        </ul>
                    </div>
                </AccordionCard>
                <AccordionCard
                    icon={<Circle_Help />}
                    title={'Как рассчитывается стоимость проекта?'}
                    fullWidth={true}
                >
                    <div className={styles.pointsList}>
                        <p>
                            Стоимость зависит от:
                        </p>
                        <ul>
                            <li>сложности задачи</li>
                            <li>объёма функционала</li>
                            <li>сроков разработки</li>
                            <li>интеграций с внешними системами</li>
                        </ul>
                        <p>После обсуждения проекта мы подготавливаем прозрачную смету и план внедрения.</p>
                    </div>
                </AccordionCard>
                <AccordionCard
                    icon={<Circle_Help />}
                    title={'Оказываете ли вы поддержку после запуска?'}
                    fullWidth={true}
                >
                    <p>
                        Да. Мы обеспечиваем техническую поддержку, обновления и сопровождение после запуска проекта.
                    </p>
                </AccordionCard>
                <AccordionCard
                    icon={<Circle_Help />}
                    title={'Как начать сотрудничество?'}
                    fullWidth={true}
                >
                    <p>
                        Вы можете оставить заявку через форму на сайте или связаться с нами по телефону и электронной почте. А также вы можете узнать примерную стоимость нужного вам решения, пройдя бриф. Мы обсудим задачу и предложим оптимальное решение.
                    </p>
                </AccordionCard>
            </div>
        </div>
    )
}

export default FAQPage