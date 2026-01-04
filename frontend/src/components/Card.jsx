import React, { useState } from 'react'
import DeleteModal from './DeleteModal'
import { Link } from 'react-router-dom'

const Card = ({ title, id, getAll }) => {
  const [delModal, setDelmodal] = useState(false)
  const [todoId, setTodoId] = useState()



  return (
    <div className='w-96 m-auto mt-5 bg-gray-100'>
      <div className='m-auto flex p-2 rounded'>
        <div className='w-80 font-semibold'>{title}</div>
        <button onClick={() => { setDelmodal(true); setTodoId(id) }}><i className="fa-solid fa-trash text-black-600"></i></button>
        <Link to={`/updateTodo/${id}`}>
          <button><i className="fa-solid fa-pen-to-square text-black-800"></i></button>
        </Link>

        {delModal && <DeleteModal setDelmodal={setDelmodal} todoId={todoId} getAll={getAll} />}
      </div>
    </div>
  )
}

export default Card
