import './App.css'
import React from 'react'
import Home from './Pages/Home'
import { SubmissionsProvider } from './context/SubmissionsContext'

const App = () => {
  return (
    <SubmissionsProvider>
      <Home /> 
    </SubmissionsProvider>
  )
};

export default App
