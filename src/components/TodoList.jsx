

import { useState } from 'react'
import './TodoList.css'

function TodoList() {
    const [tasks, setTasks] = useState(['Entrar na faculdade'])
    const [inputValue, setInputValue] = useState('')

    function inputChange(event) {
        setInputValue(event.target.value)
    }

    function buttonClick() {
        if (inputValue.trim() === '') return // evita adicionar vazio
        setTasks([...tasks, inputValue])
        setInputValue('') // limpa o campo
    }

    function deleteTask(index) {
        const newTasks = tasks.filter((_, i) => i !== index)
        setTasks(newTasks)
    }

    return (
        <div className='todo-container'>
            <div className='todo-input'>
                <input
                    placeholder="Digite a sua tarefa"
                    value={inputValue}
                    onChange={inputChange}
                />
                <button onClick={buttonClick}>Adicionar Tarefa</button>
            </div>
            <ul>
                {tasks.map((item, index) => (
                    <li key={index}>
                        {item}
                        <button onClick={() => deleteTask(index)} aria-label='DEletar tarefa'>❌</button>
                    </li>
                ))}
            </ul>
        </div>
    )
}

export default TodoList
