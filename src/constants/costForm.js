
const costPagesContent = {
    title: 'Какая у вас задача?',
    tasks: [
        {
            task: {
                title: 'Заявки, заказы и записи',
                description: 'Чтобы клиенты могли быстро оставить заявку, оформить заказ или записаться на услугу',
                tip: 'мини-приложение'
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
                            cost: 40000,
                        },
                        {
                            selectType: 'multiple',
                            selectedText: 'Онлайн-оплата',
                            status: '',
                            title: 'Принимать оплату онлайн',
                            description: 'Клиенты смогут оплачивать услуги прямо в приложении',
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
                            cost: 55000,
                        },
                        {
                            selectType: 'multiple',
                            selectedText: 'Передача и хранение данных в системе учета',
                            status: '',
                            title: 'В систему учета клиентов',
                            description: 'Заявки автоматически будут передаваться в CRM или другую вашу систему учета',
                            cost: 70000,
                        },
                    ]
                },
                {
                    question: 'Где должно работать приложение?',
                    content: [
                        {
                            selectType: 'single',
                            selectedText: 'Приложение будет в Telegram',
                            status: '',
                            title: 'Telegram',
                            description: '',
                            cost: 0,
                        },
                        {
                            selectType: 'single',
                            selectedText: 'Приложение будет в MAX',
                            status: '',
                            title: 'MAX',
                            description: '',
                            cost: 0,
                        },
                        {
                            selectType: 'single',
                            selectedText: 'Приложение будет в VK',
                            status: '',
                            title: 'VK',
                            description: '',
                            cost: 0,
                        },
                        {
                            selectType: 'single',
                            selectedText: 'Приложение будет в MAX, в VK и в Telegram',
                            status: '',
                            title: 'Tg+MAX+VK',
                            description: '',
                            cost: 0,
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
                            cost: 80000,
                        },
                        {
                            selectType: 'single',
                            selectedText: 'Уникальный дизайн',
                            status: '',
                            title: 'Креативный дизайн',
                            description: 'Уникальные визуальные решения и нестандартные интерактивные элементы. Красивые анимации',
                            cost: 0,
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
                            cost: 0,
                        },
                        {
                            selectType: 'single',
                            selectedText: 'Очень срочная разработка',
                            status: '',
                            title: 'Очень срочно',
                            description: 'Подходит, если запуск требуется в максимально короткий срок',
                            cost: 0,
                        },
                    ]
                },
            ]

        },
        {
            task: {
                title: 'Данные и показатели',
                description: 'Чтобы видеть важную информацию в одном месте и контролировать процессы',
                tip: 'аналитическая система'
            },
            baseCost: 0,
            steps: [
                {
                    question: 'Что должно делать приложение?',
                    content: [
                        {
                            selectType: 'none',
                            status: 'locked',
                            title: 'Собирать заявки от клиентов',
                            description: 'Клиенты заполняют форму, а вы получаете заявки',
                            cost: 0,
                        },
                        {
                            selectType: 'multiple',
                            status: '',
                            title: 'Показывать статус заявки',
                            description: 'Клиенты смогут видеть, на каком этапе находится их обращение',
                            cost: 0,
                        },
                        {
                            selectType: 'multiple',
                            status: '',
                            title: 'Принимать оплату онлайн',
                            description: 'Клиенты смогут оплачивать услуги прямо в приложении',
                            cost: 150000,
                        },
                    ]
                },
            ]
        },
        {
            task: {
                title: 'Контроль доступа',
                description: 'Чтобы проверять людей, которые входят в помещение, следить за тем, кто управляет транспортом или пользуется электронными системами',
                tip: 'биометрические модули'
            },
            baseCost: 2000000,
            steps: [
                {
                    question: 'Что должно делать приложение?',
                    content: [
                        {
                            selectType: 'none',
                            status: 'locked',
                            title: 'Собирать заявки от клиентов',
                            description: 'Клиенты заполняют форму, а вы получаете заявки',
                            cost: 0,
                        },
                        {
                            selectType: 'multiple',
                            status: '',
                            title: 'Показывать статус заявки',
                            description: 'Клиенты смогут видеть, на каком этапе находится их обращение',
                            cost: 0,
                        },
                        {
                            selectType: 'multiple',
                            status: '',
                            title: 'Принимать оплату онлайн',
                            description: 'Клиенты смогут оплачивать услуги прямо в приложении',
                            cost: 150000,
                        },
                    ]
                },
            ]
        },

    ]
}

export default costPagesContent