# Telegram Mini App для продажи услуг IT-компании.

## Его задача:

быстро объяснить, кто вы и что делаете

помочь клиенту выбрать тип задачи

собрать вводные без долгого созвона

дать первичную оценку

превратить интерес в заявку

отправить вам уже более тёплый лид

То есть это не “сайт ради сайта”, а цифровой пресейл-менеджер.

---

# Именование веток

main: стабильная ветка с релизным кодом.

dev: основная ветка для интеграции всех разработанных фич.

feature/: префикс для веток под новые задачи.

fix/: префикс для веток исправления багов, найденных при тестировании.

hotfix/: префикс для критических правок, которые идут сразу в main.

---

# Файлы

## Для всех компонент создавать папку с её названием

### Пример

Компонента Button

/src/components/Button/Button.jsx

/src/components/Button/Button.module.css

---

src/assets - ассеты

src/components - компоненты

src/constants - константы

src/hooks - хуки

src/pages - экраны

src/utils - необходимые файлы неподходящие под другие категории

---

# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
