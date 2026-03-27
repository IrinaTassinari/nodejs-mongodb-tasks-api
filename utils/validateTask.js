// ф-я проверки данныз при создании задачи. Здесь обязательным считается только title

export function validateTaskOnCreate(task){
    const errors = []

    if(!task.title || typeof task.title !== 'string' || !task.title.trim()){
        errors.push('Поле "title" обязательно и должно быть не пустой строкой')
    }

    if(task.description !== undefined && typeof task.description !== 'string' ){
        errors.push('Поле "description" должно быть строкой')
    }

    const allowedStatuses = ['new', 'in_progress', 'done']
    if(task.status !== undefined && !allowedStatuses.includes(task.status)){
        errors.push('Поле "status" может быть только: new, in_progress, done')
    }

    const allowedPriorities = ['low', 'medium', 'high']
    if(task.priority !== undefined && !allowedPriorities.includes(task.priority)){
        errors.push('Поле "priority" может быть только: low, medium, high')
    }
    return errors
}


/**
 * Функция проверки данных при обновлении задачи.
 * Здесь поля уже не обязательные, но если пришли, то должны быть корректными
 */
export function validateTaskOnUpdate(task) {
    const errors = [];
    if (task.title !== undefined) {
        if (typeof task.title !== 'string' || !task.title.trim()) {
            errors.push('Если поле "title" передано, оно должно быть не пустой строкой');
        }
    }
    if (task.description !== undefined && typeof task.description !== 'string') {
        errors.push('Если поле "description" передано, оно должно быть строкой');
    }
    const allowedStatuses = ['new', 'in_progress', 'done'];
    if (task.status !== undefined && !allowedStatuses.includes(task.status)) {
        errors.push('Поле "status" может быть только: new, in_progress, done');
    }
    const allowedPriorities = ['low', 'medium', 'high'];
    if (task.priority !== undefined && !allowedPriorities.includes(task.priority)) {
        errors.push('Поле "priority" может быть только: low, medium, high');
    }
    return errors;
}
