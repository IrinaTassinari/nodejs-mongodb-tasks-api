/**
 * Централищованный middleware для обработки ошибок
 * все ошибки переданные через next(error), попадут сюда
 */

function errorHandler(error, _req, res, _next){
    console.error('Ошибка на сервере: ', error)
    /**
     * если статус у задачи не задан заранее,
     * считаем ошибку серверной
     */
    const statusCode = res.statusCode !== 200 ? res.statusCode : 500
    res.status(statusCode).json({
        error: error.message || 'Внутренняя ошибка сервера'
    })
}
export default errorHandler