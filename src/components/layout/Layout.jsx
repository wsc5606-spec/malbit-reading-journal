import React from 'react'
import Header from '../common/Header'
import Navigation from './Navigation'

function Layout({ children }) {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
      <Header />
      <main className="pb-20">
        {children}
      </main>
      <Navigation />
    </div>
  )
}

export default Layout