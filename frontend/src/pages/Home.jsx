import React, { useEffect, useState } from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import MainSection from '../components/MainSection'
import axios from 'axios'
import { useTodo } from '../context/todoContext'

const Home = () => {

    const {text, handleText, handleTodo, todo} = useTodo()

    return (
        <div>
            <Header />
            <div className='flex justify-center text-2xl mt-5'>
                <input className='outline-none' type="text" placeholder='enter title' value={text} onChange={handleText} />
                <button className='text-white bg-black rounded-full font-bold p-2 box-border' onClick={() => handleTodo(text)}>Add</button>
            </div>
            <MainSection todo={todo} />
            <Footer />
        </div>
    )
}

export default Home