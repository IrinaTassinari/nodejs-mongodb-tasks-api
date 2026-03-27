import express from 'express'
import dotenv from 'dotenv'
import { connectToDatabase, closeDatabaseConnection } from './db/index.js'
import errorHandler from './middleware/errorHandler.js'
import notFound from './middleware/notFound.js'
import tasksRoutes from './routers/tasks.routes.js'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 3000

app.use(express.json())

app.get('/', (_req,res) => {
    res.json({
        message: 'API сервер запущен и работает'
    })
})

//подключаем маршруты для задач
//все маршруты для задач будут начинатся с /tasks
app.use('/tasks', tasksRoutes)

//если маршрут не найден, тогда вызывается notFound middleware. 
//Его ставят после всех маршрутов
app.use(notFound)

//Централизованный обработчик ошибок.
//Должен стоять самым последним
app.use(errorHandler)

// ф-я запуска express web сервера
// сначала подлючаемся к БД, потом запускаем express web сервер
async function startServer(){
    try{
        await connectToDatabase()

        app.listen(PORT, () => {
            console.log(`Сервер запущен на http://localhost:${PORT}`)
        })
    } catch(error){
        console.error('Не удалось запустить сервер: ', error.message)
        process.exit(1)
    }
}
startServer()

//корректное завершение
process.on('SIGINT', async () => {
    console.log('Завершение работы приложения')
    await closeDatabaseConnection()
    process.exit(0)
})

//process - это встроенный объект который вызывает разные методы(process.exit, process.on,  etc)