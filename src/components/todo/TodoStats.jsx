import React from 'react'
import { CheckCircle, Circle } from 'lucide-react'

function TodoStats({ todos }) {
  const completedCount = todos.filter(todo => todo.completed).length
  const totalCount = todos.length
  const completionRate = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">통계</h3>
        <span className="text-2xl font-bold text-blue-600">{completionRate}%</span>
      </div>
      
      <div className="grid grid-cols-2 gap-4">
        <div className="flex items-center space-x-2">
          <Circle className="text-gray-400" size={20} />
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400">미완료</p>
            <p className="text-lg font-semibold text-gray-900 dark:text-white">{totalCount - completedCount}</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          <CheckCircle className="text-green-600" size={20} />
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400">완료</p>
            <p className="text-lg font-semibold text-gray-900 dark:text-white">{completedCount}</p>
          </div>
        </div>
      </div>
      
      <div className="mt-4">
        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
          <div
            className="bg-blue-600 h-2 rounded-full transition-all duration-300"
            style={{ width: `${completionRate}%` }}
          />
        </div>
      </div>
    </div>
  )
}

export default TodoStats