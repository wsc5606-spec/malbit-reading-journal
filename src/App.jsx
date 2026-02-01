import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { ThemeProvider } from './context/ThemeContext'
import Layout from './components/layout/Layout'
import HomePage from './pages/HomePage'
import TodoDetailPage from './pages/TodoDetailPage'
import TodoFormPage from './pages/TodoFormPage'
import SettingsPage from './pages/SettingsPage'

function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/todo/:id" element={<TodoDetailPage />} />
            <Route path="/todo/new" element={<TodoFormPage />} />
            <Route path="/todo/:id/edit" element={<TodoFormPage />} />
            <Route path="/settings" element={<SettingsPage />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </ThemeProvider>
  )
}

export default App