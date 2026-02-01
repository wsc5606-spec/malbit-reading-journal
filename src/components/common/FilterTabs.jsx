import React from 'react'

function FilterTabs({ activeFilter, onFilterChange, filters }) {
  return (
    <div className="flex space-x-1 p-1 bg-gray-100 dark:bg-gray-700 rounded-lg">
      {filters.map((filter) => (
        <button
          key={filter.value}
          onClick={() => onFilterChange(filter.value)}
          className={`flex-1 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
            activeFilter === filter.value
              ? 'bg-white dark:bg-gray-800 text-gray-900 dark:text-white shadow'
              : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'
          }`}
        >
          {filter.label}
        </button>
      ))}
    </div>
  )
}

export default FilterTabs