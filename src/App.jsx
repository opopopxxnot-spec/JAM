import React from 'react'
import MarksProvider from './MarksContent'
import AddMarks from './AddMarks'
import MarksList from './MarkList'
import './App.css'

export default function App() {
  return (
    <MarksProvider>
      <div className="app-container">
        <h1>Student Marks Management</h1>
        <div className="app-content">
          <AddMarks />
          <MarksList />
        </div>
      </div>
    </MarksProvider>
  )
}
