import React, { useState, useMemo } from 'react'
import { useTodos } from '../hooks/useTodos'
import SearchBar from '../components/common/SearchBar'
import FilterTabs from '../components/common/FilterTabs'
import TodoList from '../components/todo/TodoList'
import QuickAddTodo from '../components/todo/QuickAddTodo'
import TodoStats from '../components/todo/TodoStats'
import { filterByDate, filterByStatus, searchTodos } from '../utils/todoFilters'

function HomePage() {
  const { todos, addTodo, toggleTodo, deleteTodo } = useTodos()
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [dateFilter, setDateFilter] = useState('all')

  const filteredTodos = useMemo(() => {
    let result = todos
    result = searchTodos(result, searchQuery)
    result = filterByStatus(result, statusFilter)
    result = filterByDate(result, dateFilter)
    return result
  }, [todos, searchQuery, statusFilter, dateFilter])

  const statusFilters = [
    { label: '전체', value: 'all' },
    { label: '미완료', value: 'pending' },
    { label: '완료', value: 'completed' }
  ]

  const dateFilters = [
    { label: '전체', value: 'all' },
    { label: '오늘', value: 'today' },
    { label: '이번주', value: 'week' }
  ]

  const handleQuickAdd = ({ title }) => {
    addTodo({
      title,
      content: '',
      priority: 'normal'
    })
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-6 space-y-6">
      <div className="space-y-4">
        <SearchBar
          value={searchQuery}
          onChange={setSearchQuery}
          placeholder="할 일 검색..."
        />
        
        <div className="space-y-4">
          <div>
            <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">상태별 필터</h3>
            <FilterTabs
              activeFilter={statusFilter}
              onFilterChange={setStatusFilter}
              filters={statusFilters}
            />
          </div>
          
          <div>
            <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">날짜별 필터</h3>
            <FilterTabs
              activeFilter={dateFilter}
              onFilterChange={setDateFilter}
              filters={dateFilters}
            />
          </div>
        </div>
      </div>

      <TodoStats todos={todos} />
      
      <QuickAddTodo onAdd={handleQuickAdd} />
      
      <TodoList
        todos={filteredTodos}
        onToggle={toggleTodo}
        onDelete={deleteTodo}
      />
    </div>
  )
}

export default HomePage