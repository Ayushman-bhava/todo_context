import React from 'react'
import {BrowserRouter, Route, Routes} from 'react-router-dom'
import Home from './pages/Home'
import EditModal from './components/EditModal'
import { TodoProvider } from './context/todoContext'

const App = () => {
  return (
    <>
    <TodoProvider>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Home/>} />
          <Route path='/updateTodo/:id' element={<EditModal/>} />
        </Routes>
      </BrowserRouter>
    </TodoProvider>
    </>
  )
}

export default App
