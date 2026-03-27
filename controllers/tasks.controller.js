import { ObjectId } from "mongodb";
import { getDb } from "../db/index.js";
import isValidObjectId from "../utils/isValidObjectId.js";

import{
    validateTaskOnCreate,
    validateTaskOnUpdate
} from './../utils/validateTask.js'

//
export async function createTask(req,res,next){
    try{
        const db = getDb()
        const tasksCollection = db.collection('tasks')

        //достаем новую задачу из тела запроса
        const newTask = req.body

        //проверяем входные данные
        const validationErrors = validateTaskOnCreate(newTask)

        //проверка на ошибки при валидации данных новой задачи
        if(validationErrors.length > 0){
            return res.status(400).json({
                error: 'Validation error',
                details: validationErrors
            })
        }

        //собираем объект задачи, кот-й уйдет в БД
        const taskToInsert = {
            title: newTask.title.trim(),
            description: newTask.description?.trim() || '',
            status: newTask.status || 'new',
            priority: newTask.priority || 'medium',
            createdAt: new Date(),
            updatedAt: new Date()
        }

        //записываем об-т задачи в БД в коллекцию taskCollection 
        const result = await tasksCollection.insertOne(taskToInsert)

        //получаем уже созданный документ по insertedId
        const createdTask = await tasksCollection.findOne({
            _id: result.insertedId
        })
        return res.status(201).json(createdTask)

    }catch(error){
        next(error)
    }
}

/**
 * Контроллер получения всех задач.
 * GET /tasks
 */
export async function getAllTasks(_req, res, next) {
    try {
        const db = getDb();
        const tasksCollection = db.collection('tasks');
        // Находим все задачи
        const tasks = await tasksCollection
            .find()
            .sort({ createdAt: -1 })
            .toArray();
        return res.json(tasks);
    } catch (error) {
        next(error);
    }
}

/**
 * Контроллер одной задачи.
 * GET /tasks/:id
 */
export async function getTaskById(req, res, next) {
    try {
        const db = getDb();
        const tasksCollection = db.collection('tasks');
        const { id } = req.params;
        if (!isValidObjectId(id)) {
            return res.status(400).json({
                error: 'Некорректный id задачи'
            });
        }
        const task = await tasksCollection.findOne({
            _id: new ObjectId(id)
        })
        if (!task) {
            return res.status(404).json({
                error: 'Задача не найдена'
            });
        }
        return res.json(task);
    } catch (error) {
        next(error);
    }
}

//Контроллер обновления задачи
export async function updateTask(req, res, next) {
    try {
        const db = getDb();
        const tasksCollection = db.collection('tasks');
        const { id } = req.params;

        const updateData = req.body

        if (!isValidObjectId(id)) {
            return res.status(400).json({
                error: 'Некорректный id задачи'
            });
        }

        const validationErrors = validateTaskOnUpdate(updateData)

        //проверка на ошибки при валидации данных для обновления задачи
        if(validationErrors.length > 0){
            return res.status(400).json({
                error: 'Validation error',
                details: validationErrors
            })
        }

        // создаем объект только из тех полей, которые разрешено менять
        const fieldsToUpdate = {}

        if(updateData.title !== undefined){
            fieldsToUpdate.title = updateData.title.trim()
        }
        if(updateData.description !== undefined){
            fieldsToUpdate.description = updateData.description.trim()
        }
        if(updateData.status !== undefined){
            fieldsToUpdate.status = updateData.status
        }
        if(updateData.priority !== undefined){
            fieldsToUpdate.priority = updateData.priority
        }
        fieldsToUpdate.updatedAt = new Date()

       //если кроме updatedAt больше ничего не пришло - значит обновлять нечего
       if(Object.keys(fieldsToUpdate).length === 1){
        return res.status(400).json({
            error: 'Нет данных для обновления'
        })
       }

       const result = await tasksCollection.updateOne(
            {_id: new ObjectId(id)},
            {$set: fieldsToUpdate}
       );

       if(result.matchedCount === 0){
            return res.status(404).json({
                error: 'Задача не найдена'
            })
       }

        const updatedTask = await tasksCollection.findOne({
            _id: new ObjectId(id)
        })

       
        return res.json({
            message: 'Задача успешно обновлена',
            task: updatedTask
        });
    } catch (error) {
        next(error);
    }
}

/**
 * Контроллер удаления одной задачи.
 * DELETE /tasks/:id
 */
export async function deleteTask(req, res, next) {
    try {
        const db = getDb();
        const tasksCollection = db.collection('tasks');

        const { id } = req.params;

        if (!isValidObjectId(id)) {
            return res.status(400).json({
                error: 'Некорректный id задачи'
            });
        }
        const result = await tasksCollection.deleteOne({
            _id: new ObjectId(id)
        })
        if (result.deletedCount === 0) {
            return res.status(404).json({
                error: 'Задача не найдена'
            });
        }
        return res.json({
            message: 'Задача успешно удалена'
        });
    } catch (error) {
        next(error);
    }
}
