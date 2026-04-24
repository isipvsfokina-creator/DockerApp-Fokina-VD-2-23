# React App in Docker

Минимальное React-приложение (счётчик кликов), упакованное в Docker с использованием многоступенчатой сборки.

![![alt text](app.png)](screenshot.png)

Соберите Docker-образ: `docker build -t my-react-app .`

Запустите контейнер: `docker run -p 8080:80 my-react-app`

Откройте приложение в браузере по адресу: http://localhost:8080

Если используете docker-compose.yml, запустите командой: `docker-compose up -d`