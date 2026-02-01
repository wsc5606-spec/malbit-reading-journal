import React from 'react'
import { useNavigate } from 'react-router-dom'
import { Check, Circle, Trash2 } from 'lucide-react'
import { formatDate } from '../../utils/dateUtils'

function TodoItem({ todo, onToggle, onDelete }) {
  const navigate = useNavigate()

  const priorityColors = {
    high: 'border-red-500',
    normal: 'border-gray-300 dark:border-gray-600',
    low: 'border-green-500'
  }

  return (
    <div
      className={`bg-white dark:bg-gray-800 rounded-lg border-l-4 ${priorityColors[todo.priority]} shadow-sm hover:shadow-md transition-shadow`}
    >
      <div className="flex items-center p-4">
        <button
          onClick={() => onToggle(todo.id)}
          className="mr-3 flex-shrink-0"
          aria-label="완료 상태 변경"
        >
          {todo.completed ? (
            <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center">
              <Check size={16} className="text-white" />
            </div>
          ) : (
            <Circle size={24} className="text-gray-400" />
          )}
        </button>
        
        <div
          className="flex-1 cursor-pointer"
          onClick={() => navigate(`/todo/${todo.id}`)}
        >
          <h3 className={`font-medium ${
            todo.completed
              ? 'text-gray-500 dark:text-gray-400 line-through'
              : 'text-gray-900 dark:text-white'
          }`}>
            {todo.title}
          </h3>
          {todo.dueDate && (
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
              마감: {formatDate(todo.dueDate)}
            </p>
          )}
        </div>
        
        <button
          onClick={() => onDelete(todo.id)}
          className="ml-3 p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
          aria-label="삭제"
        >
          <Trash2 size={18} />
        </button>
      </div>
    </div>
  )
}

export default TodoItem