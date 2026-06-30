import { useState } from 'react'
import UserContextProvider from './context/UserContextProvider'
import Login from './components/Login'
import Profile from './components/Profile'

function App() {

  return (
    <UserContextProvider>
      <div className='flex flex-col justify-center items-center min-h-screen bg-zinc-400'>
      <h1 className='text-3xl'>context api mai swagat hai</h1>
      <Login/>
      <Profile />
      </div>
    </UserContextProvider>
  )
}

export default App
