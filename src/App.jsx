import React from 'react'
import { BrowserRouter,Route,Routes } from 'react-router-dom'
import Blog from './components/Blog'
import AddBlog from './components/AddBlog'
import Nav from './components/Nav'

function App() {
  return (
    <div>
      <BrowserRouter>
      
      <Nav></Nav>
      <Routes>
        <Route path='/' element={<Blog></Blog>}></Route>
        <Route path='/add' element={<AddBlog></AddBlog>}></Route>
      </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App