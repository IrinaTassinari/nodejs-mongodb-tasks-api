import { MongoClient } from "mongodb";
import dotenv from 'dotenv'

dotenv.config()

//получаем настройки полкдючения из .env
const mongoUrl = process.env.MONGO_URL
const dbName = process.env.DB_NAME

// Переменные для хранения клиента и полключ-е к БД - они будут доступны после успешного соединения
// client на начале - undefined
let client
let db

//ф-я подкобчения к MongoDB = вызывается один раз при старте сервера
export async function connectToDatabase(){
    try{
        if(!mongoUrl){
            throw new Error('Переменная MONGO_URL не указана в .env')
        }
        if(!dbName){
            throw new Error('Переменная DB_NAME не указана в .env')
        }

        //подключились к MongoDB. Экземпляр подключения к кластеру в client
        client = new MongoClient(mongoUrl)

        // сначала подключились к кластеру
        await client.connect() 

        //а тут уже к базе данных - получили экземпляр подкоючения к БД
        db = client.db(dbName)

        console.log('Подключение к MongoDB выполнено успешно')
        console.log(`Текущая база данных ${dbName}`)

    } catch(error){
        console.error('Ошибка подкоючения к MongoDB: ', error.message)
        throw error
    }
}


//создаем ф-ю, которая возвращает активное подключение к БД
//если база ещё не подключена - выбрасываем ошибку
export function getDb(){
    if(!db){
        throw new Error('БД ещё не полкоючена')
    }
    return db
}

// Функция закрытия соединения с MongoDB
// Полезно, при завершении работы 
export async function closeDatabaseConnection(){
    if(client){
        await client.close()
        console.log('Соединение с MongoDB закрыто')
    }
}