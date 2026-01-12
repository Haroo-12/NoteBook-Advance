import React from 'react'
import NotebookForm from '../components/Notebook/NotebookForm'
import NotebookItem from '../components/Notebook/NotebookItem'

const Content = () => {
  return (
    <div>
      <h1 className='text-3xl font-bold text-center m-2 text-white'>Advance Notebook App</h1>
      <NotebookForm />
      <NotebookItem/>
    </div>
  )
}

export default Content
