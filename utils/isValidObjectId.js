//Импортируется ObjectId из драйвера MongoDB. Это специальный тип для поля _id в документах.
import { ObjectId } from 'mongodb';
/**
 * Проверяет, является ли строка корректным MongoDB ObjectId
 * Это нужно перед поиском, обновлением и удалением документа 
 
ObjectId.isValid(id); использует готовую функцию из библиотеки mongodb. Внутри драйвера MongoDB уже прописаны правила, каким должен быть ObjectId.

Обычно валидный ObjectId:

это строка из 24 символов
и эти символы должны быть шестнадцатеричными: 0-9 и a-f
*/
function isValidObjectId(id){
    return ObjectId.isValid(id);
}
export default isValidObjectId;

