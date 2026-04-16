import { Layout } from '@components/Layout/Layout';
import { RequestPage } from '@pages/request/RequestPage/RequestPage';
import { SingleSelectList } from '@components/SingleSelectList/SingleSelectList';
import { MultipleSelectList } from '@components/MultipleSelectList/MultipleSelectList';
import { SolutionsList } from '@components/SolutionsList/SolutionsList';

function App() {

  const optionsList = [
    'Сайт',
    'Веб-сервис',
    'Мобильное приложение',
    'Telegram Mini App',
    'Другое',
  ]

  const optionsList2 = [
    'Клиенты (внешние)',
    'Сотрудники',
    'Новая аудитория',
    'Все выше перечисленное',
  ]

  const optionsList3 = [
    'Срочно (2 месяца)',
    'Средне (1-3 месяца)',
    'Не спешим (до года)',
    'Другое',
  ]

  const optionsList4 = [
    'Личный кабинет',
    'Авторизация',
    'Оплата',
    'Интеграция с CRM',
    'Админка',
    'Уведомления',
    'AI-функции',
  ]

  return (
    <>
      <div className='container'>
        {/* <SolutionsList></SolutionsList> */}
        <RequestPage
          questionText='Что нужно сделать?'
          buttonText='Далее'
        >
          <SingleSelectList listName='product' options={optionsList}></SingleSelectList>
        </RequestPage>
      </div>
    </>
  );
}

export default App;
