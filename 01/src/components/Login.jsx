import React, {useState, useContext} from 'react'
import UserContext from "../context/UserContext"
const Login = () => {
    const [username, setUsername]= useState("")
    const [password, setPassword]= useState("")

    const {setUser}= useContext(UserContext)

    const handleSubmit=(e)=>{
        e.preventDefault()
        setUser({username,password})  
    }
  return (
    <div className='flex flex-col justify-center items-center bg-blue-300 p-10 rounded-lg shadow-md text-center font-bold text gap-4'>
        <h2>Login</h2>
        <input className='border-2 bg-zinc-200 border-zinc-400 px-2 py-1' type='text' value={username} onChange={(e)=>setUsername(e.target.value)} placeholder='username'   />
        <input className='border-2 bg-zinc-200 border-zinc-400 px-2 py-1' type='text' value={password} onChange={(e)=>setPassword(e.target.value)} placeholder='password'   />
        <button className="bg-emerald-500 rounded-2xl px-4 py-2 mt-2" onClick={handleSubmit}>Submit</button>
    </div>
  )
}

export default Login