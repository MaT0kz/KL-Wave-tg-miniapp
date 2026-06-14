import vkIcon from '@assets/svg/vk.svg?url'
import maxIcon from '@assets/svg/max.svg?url'
import telegramIcon from '@assets/svg/telegram.svg?url'
import messengersIcons from '@assets/svg/messengers.svg?url'

import modelP from '@assets/images/cost/modelP.png'
import modelC from '@assets/images/cost/modelC.png'
import modelM from '@assets/images/cost/modelM.png'

const costPagesContent = {
    title: 'Какая у вас задача?',
    tasks: [
        {
            task: {
                name: 'Мини-приложение',
                title: 'Заявки, заказы и записи',
                description: 'Чтобы клиенты могли быстро оставить заявку, оформить заказ или записаться на услугу',
                tipText: 'Подходящий формат:',
                tipValue: 'мини-приложение',
                costText: 'Это начальная стоимость мини-приложения',
                baseOptions: ['Базовый сценарий', 'Форма заявки', 'Базовый дизайн']
            },
            baseCost: 500000,
            steps: [
                {
                    question: 'Что должно делать приложение?',
                    content: [
                        {
                            selectType: 'none',
                            selectedText: '',
                            status: 'locked',
                            title: 'Собирать заявки от клиентов',
                            description: 'Клиенты заполняют форму, а вы получаете заявки',
                            cost: 0,
                        },
                        {
                            selectType: 'multiple',
                            selectedText: 'Статус заявки',
                            status: '',
                            title: 'Показывать статус заявки',
                            description: 'Клиенты смогут видеть, на каком этапе находится их обращение',
                            bannerCostText: '+ 40 000 ₽',
                            cost: 40000,
                        },
                        {
                            selectType: 'multiple',
                            selectedText: 'Онлайн-оплата',
                            status: '',
                            title: 'Принимать оплату онлайн',
                            description: 'Клиенты смогут оплачивать услуги прямо в приложении',
                            bannerCostText: '+ 150 000 ₽',
                            cost: 150000,
                        },
                    ]
                },
                {
                    question: 'Как вы хотите получать заявки?',
                    content: [
                        {
                            selectType: 'none',
                            selectedText: '',
                            status: 'locked',
                            title: 'На почту или в чат',
                            description: 'Обращения приходят на почту или в чат',
                            cost: 0,
                        },
                        {
                            selectType: 'multiple',
                            selectedText: 'Передача и хранение данных в таблице',
                            status: '',
                            title: 'В таблицу',
                            description: 'Все обращения собираются и хранятся в общей таблице',
                            bannerCostText: '+ 55 000 ₽',
                            cost: 55000,
                        },
                        {
                            selectType: 'multiple',
                            selectedText: 'Передача и хранение данных в системе учета',
                            status: '',
                            title: 'В систему учета клиентов',
                            description: 'Заявки автоматически будут передаваться в CRM или другую вашу систему учета',
                            bannerCostText: '+ 70 000 ₽',
                            cost: 70000,
                        },
                    ]
                },
                {
                    question: 'Где должно работать приложение?',
                    content: [
                        {
                            selectType: 'single',
                            isBased: true,
                            imageUrl: telegramIcon,
                            selectedText: 'Приложение будет в Telegram',
                            status: '',
                            title: 'Telegram',
                            description: '',
                            cost: 0,
                        },
                        {
                            selectType: 'single',
                            isBased: true,
                            imageUrl: maxIcon,
                            selectedText: 'Приложение будет в MAX',
                            status: '',
                            title: 'MAX',
                            description: '',
                            cost: 0,
                        },
                        {
                            selectType: 'single',
                            isBased: true,
                            imageUrl: vkIcon,
                            selectedText: 'Приложение будет в VK',
                            status: '',
                            title: 'VK',
                            description: '',
                            cost: 0,
                        },
                        {
                            selectType: 'single',
                            isBased: true,
                            imageUrl: messengersIcons,
                            selectedText: 'Приложение будет в MAX, в VK и в Telegram',
                            status: '',
                            title: 'Tg+MAX+VK',
                            description: '',
                            cost: 50000,
                        },
                    ]
                },
                {
                    question: 'Какой дизайн вы хотите?',
                    content: [
                        {
                            selectType: 'none',
                            selectedText: 'Приложение будет в MAX, в VK и в Telegram',
                            status: 'locked',
                            title: 'Базовый дизайн',
                            description: 'Стандартные элементы и экраны',
                            cost: 0,
                        },
                        {
                            selectType: 'single',
                            selectedText: 'Дизайн под ваш фирменный стиль',
                            status: '',
                            title: 'Под ваш фирменный стиль',
                            description: 'Адаптация цветов, фирменные шрифты и элементы под ваш бренд',
                            bannerCostText: '+ 80 000 ₽',
                            cost: 80000,
                        },
                        {
                            selectType: 'single',
                            selectedText: 'Уникальный дизайн',
                            status: '',
                            title: 'Креативный дизайн',
                            description: 'Уникальные визуальные решения и нестандартные интерактивные элементы. Красивые анимации',
                            bannerCostText: '+ 150 000 ₽',
                            cost: 150000,
                        },
                    ]
                },
                {
                    question: 'Какие у вас сроки?',
                    content: [
                        {
                            selectType: 'single',
                            selectedText: 'Не срочная разработка',
                            status: '',
                            title: 'Не срочно',
                            description: 'Подходит, если сроки запуска не ограничены',
                            cost: 0,
                        },
                        {
                            selectType: 'single',
                            selectedText: 'Ускоренная разработка',
                            status: '',
                            title: 'Ускоренная разработка',
                            description: 'Это требует наших дополнительных ресурсов',
                            coefficient: 1.1,
                            cost: 0,
                        },
                        {
                            selectType: 'single',
                            selectedText: 'Очень срочная разработка',
                            status: '',
                            title: 'Очень срочно',
                            description: 'Подходит, если запуск требуется в максимально короткий срок',
                            coefficient: 1.2,
                            cost: 0,
                        },
                    ]
                },
            ]

        },
        {
            task: {
                name: 'Aналитическая система',
                title: 'Данные и показатели',
                description: 'Чтобы видеть важную информацию в одном месте и контролировать процессы',
                tipText: 'Подходящий формат:',
                tipValue: 'аналитическая система',
                costText: 'Это начальная стоимость аналитической системы',
                baseOptions: ['Базовая структура системы', '1 источник данных', 'Стандартные фильтры', 'До 5 пользователей', 'Базовый дизайн']
            },
            baseCost: 2000000,
            steps: [
                {
                    question: 'Сколько у вас источников данных?',
                    content: [
                        {
                            selectType: 'none',
                            selectedText: '',
                            status: 'locked',
                            title: '1 источник данных',
                            description: 'Подходит, если ваши данные хранятся в одном месте',
                            cost: 0,
                        },
                        {
                            selectType: 'single',
                            selectedText: 'До 4 источников данных',
                            status: '',
                            title: 'До 4 источников',
                            description: 'Подходит, если нужны данные из разных источников',
                            bannerCostText: '+ 300 000 ₽',
                            cost: 300000,
                        },
                        {
                            selectType: 'single',
                            selectedText: 'Более 4 источников данных',
                            status: '',
                            title: 'Более 4 источников',
                            description: 'Подходит, если данных много и они находятся в разных местах',
                            bannerCostText: '+ 500 000 ₽',
                            cost: 500000,
                        },
                    ]
                },
                {
                    question: 'В каком формате хранятся данные?',
                    content: [
                        {
                            selectType: 'none',
                            selectedText: '',
                            status: 'locked',
                            title: 'Excel и CSV',
                            description: 'Например: таблицы с заявками, продажами, остатками, отчётами или другими показателями',
                            cost: 0,
                        },
                        {
                            selectType: 'multiple',
                            selectedText: 'PDF, Word, TXT',
                            status: '',
                            title: 'PDF, Word или TXT-документы',
                            description: 'Например: договоры, акты, счета и другие текстовые документы',
                            bannerCostText: '+ 90 000 ₽',
                            cost: 90000,
                        },
                        {
                            selectType: 'multiple',
                            selectedText: 'Сканы и изображения',
                            status: '',
                            title: 'Сканы и изображения',
                            description: 'Фото документов, сканы, чеки, акты или другие изображения, из которых нужно получать данные',
                            bannerCostText: '+ 165 000 ₽',
                            cost: 165000,
                        },
                    ]
                },
                {
                    question: 'Какие функции анализа нужны?',
                    content: [
                        {
                            selectType: 'none',
                            selectedText: '',
                            status: 'locked',
                            title: 'Базовые таблицы и фильтры',
                            description: 'Можно будет открывать таблицы, использовать поиск и базовые фильтры',
                            cost: 0,
                        },
                        {
                            selectType: 'multiple',
                            selectedText: 'Дашбоарды и графики',
                            status: '',
                            title: 'Дашбоарды и графики',
                            description: 'Это наглядные метрики и диаграммы для более детального анализа',
                            bannerCostText: '+ 150 000 ₽',
                            cost: 150000,
                        },
                        {
                            selectType: 'multiple',
                            selectedText: 'Сопоставление и сверка данных',
                            status: '',
                            title: 'Сопоставление и сверка данных',
                            description: 'Подходит, если нужно сравнивать показатели и показывать расхождения',
                            bannerCostText: '+ 260 000 ₽',
                            cost: 260000,
                        },
                        {
                            selectType: 'multiple',
                            selectedText: 'Статусы и предупреждения',
                            status: '',
                            title: 'Статусы и предупреждения',
                            description: 'Показывать просрочки, ошибки, незагруженные документы и важные изменения',
                            bannerCostText: '+ 100 000 ₽',
                            cost: 100000,
                        },
                    ]
                },
                {
                    question: 'Кто будет пользоваться системой?',
                    content: [
                        {
                            selectType: 'none',
                            selectedText: '',
                            status: 'locked',
                            title: 'Базовые роли (до 5)',
                            description: 'Основные роли пользователей и соотвествующие права доступа',
                            cost: 0,
                        },
                        {
                            selectType: 'multiple',
                            selectedText: 'Расширенные роли (до 15)',
                            status: '',
                            title: 'Расширенные роли (до 15)',
                            description: 'Подходит для большой команды, где много должностей и разные обязанности',
                            bannerCostText: '+ 200 000 ₽',
                            cost: 200000,
                        },
                        {
                            selectType: 'multiple',
                            selectedText: 'История действия',
                            status: '',
                            title: 'История действия',
                            description: 'Если нужно фиксировать изменения в системе, внесенные пользователями',
                            bannerCostText: '+ 160 000 ₽',
                            cost: 160000,
                        },
                    ]
                },
                {
                    question: 'Насколько индивидуальным должен быть дизайн?',
                    content: [
                        {
                            selectType: 'none',
                            selectedText: '',
                            status: 'locked',
                            title: 'Базовый дизайн',
                            description: 'Стандартные элементы и экраны',
                            cost: 0,
                        },
                        {
                            selectType: 'single',
                            selectedText: 'Дизайн под ваш фирменный стиль',
                            status: '',
                            title: 'Под ваш фирменный стиль',
                            description: 'Адаптация цветов, фирменные шрифты и элементы под ваш бренд',
                            bannerCostText: '+ 145 000 ₽',
                            cost: 145000,
                        },
                        {
                            selectType: 'single',
                            selectedText: 'Креативный дизайн',
                            status: '',
                            title: 'Креативный дизайн',
                            description: 'Уникальные визуальные решения и нестандартные интерактивные элементы. Красивые анимации',
                            bannerCostText: '+ 300 000 ₽',
                            cost: 300000,
                        },
                    ]
                },
                {
                    question: 'Можно выбрать доп. функции',
                    content: [
                        {
                            selectType: 'none',
                            selectedText: '',
                            status: 'locked',
                            title: 'Без доп. функций',
                            description: 'Базовый функционал и структура системы',
                            cost: 0,
                        },
                        {
                            selectType: 'multiple',
                            selectedText: 'Отправлять уведомления',
                            status: '',
                            title: 'Отправлять уведомления',
                            description: 'Вы сможете получать уведомление о важных событиях и изменениях',
                            bannerCostText: '+ 45 000 ₽',
                            cost: 45000,
                        },
                        {
                            selectType: 'multiple',
                            selectedText: 'Дополнительные разделы',
                            status: '',
                            title: 'Дополнительные разделы',
                            description: 'Новые страницы, личные кабинеты и другие разделы системы по вашему запросу. Детали уточняются непосредственно с компанией',
                            bannerCostText: '+ 150 000 ₽',
                            cost: 150000,
                        },
                    ]
                },
                {
                    question: 'Какие у вас сроки?',
                    content: [
                        {
                            selectType: 'single',
                            selectedText: 'Не срочная разработка',
                            status: '',
                            title: 'Не срочно',
                            description: 'Подходит, если сроки запуска не ограничены',
                            cost: 0,
                        },
                        {
                            selectType: 'single',
                            selectedText: 'Ускоренная разработка',
                            status: '',
                            title: 'Ускоренная разработка',
                            description: 'Это требует наших дополнительных ресурсов',
                            coefficient: 1.1,
                            cost: 0,
                        },
                        {
                            selectType: 'single',
                            selectedText: 'Очень срочная разработка',
                            status: '',
                            title: 'Подходит, если запуск требуется в максимально короткий срок',
                            description: 'Новые страницы, личные кабинеты и другие разделы системы по вашему запросу. Детали уточняются непосредственно с компанией',
                            coefficient: 1.2,
                            cost: 0,
                        },
                    ]
                },
            ]
        },
        {
            task: {
                name: 'Биометрический модуль',
                title: 'Контроль доступа',
                description: 'Чтобы проверять людей, которые входят в помещение, следить за тем, кто управляет транспортом или пользуется электронными системами',
                tipText: 'Подходящий формат:',
                tipValue: 'биометрические модули',
                costText: 'Нажмите “Далее” и выберите конкретный модуль для дальнейшего расчета',
                baseOptions: []
            },
            baseCost: 0,
            steps: [
                {
                    question: 'Выберите подходящую модель',
                    content: [
                        {
                            selectType: 'single',
                            lockable: true,
                            selectedText: 'Биометрический модуль "Model M"',
                            model: 'Биометрический модуль M',
                            imageUrl: modelM,
                            status: '',
                            title: 'Model M',
                            description: 'Вход в информационные системы. Подходит, если нужно безопасно входить в корпоративные программы, ноутбуки, планшеты или компьютеры без логина и пароля',
                            bannerCostText: 'от 45 000 ₽ за устройство',
                            cost: 45000,
                        },
                        {
                            selectType: 'single',
                            lockable: true,
                            selectedText: 'Биометрический модуль "Model C"',
                            model: 'Биометрический модуль C',
                            imageUrl: modelC,
                            status: '',
                            title: 'Model C',
                            description: 'Транспорт. Подходит, если нужно контролировать, кто находится за рулём транспортного средства',
                            bannerCostText: 'от 65 000 ₽ за устройство',
                            cost: 65000,
                        },
                        {
                            selectType: 'single',
                            lockable: true,
                            selectedText: 'Биометрический модуль "Model P"',
                            model: 'Биометрический модуль P',
                            imageUrl: modelP,
                            status: '',
                            title: 'Model P',
                            description: 'Контроль доступа. Подходит, если нужно автоматизировать идентификацию людей при входе в офисы, здания, сервисные зоны или при удалённой проверке личности',
                            bannerCostText: 'от 85 000 ₽ за устройство',
                            cost: 85000,
                        },
                    ]
                },
                {
                    question: 'Сколько устройств нужно?',
                    content: [
                        {
                            selectType: 'single',
                            selectedText: '1 устройство',
                            status: '',
                            title: '1 устройство',
                            description: 'Для одной точки доступа или тестового внедрения',
                            cost: 0,
                        },
                        {
                            selectType: 'single',
                            selectedText: 'Несколько устройств',
                            tipText: 'Максимальное количество:',
                            tipValue: 100,
                            quantity: 1,
                            status: '',
                            title: 'Точное количество',
                            description: '',
                            mode: 'counter',
                            cost: 0,
                        },
                        {
                            selectType: 'single',
                            selectedText: 'Не знаю, сколько нужно устройств',
                            status: '',
                            title: 'Не знаю, сколько нужно',
                            description: 'После заполнения заявки, мы свяжемся с вами, проконсультируем и определим нужное количество',
                            cost: 0,
                        },
                    ]
                },
            ]
        },

    ]
}

export default costPagesContent