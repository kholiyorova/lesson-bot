import axios from 'axios'
import React, { useState } from 'react'

const App = () => {
  const [form, setForm] = useState({name: "", email: "", description: "" })
  const token = "8457285361:AAFDVars4SmdVitRUSDyQWFHn6SLqrEB1RY"
  const id = 7603582061
  const url = 'https://api.telegram.org/bot${token}/sendMessage'
  const  InfoChange = (e) => {
    const { name, value } = e.target
    setForm({ ...form, [name]: value })
  }
  const cleanForm = () => {
    setForm({
      name: "",
      email: "",
      description: ""
    });
  }
  const InfoSend = (e) => {
      e.preventDefault()
      console.log(form)
      axios.post(url, {
        chat_id: id,
        text: `${form.name} \n${form.email} \n${form.description}` 
      }).then(res => {
        InfoSend()
      }).then(err => {
        console.log(err)
      })
    }

  return (
    <div className='flex justify-center items-center h-dvh'>
      <form action="#" className='max-w-100 w-full shadow p-7  rounded-[10px]'>
        <div className="flex flex-col gap-1 mb-2.5">
          <label htmlFor="">Name</label>
          <input onChange={InfoChange} type="text" placeholder='Your name'className='py-1 px-3 border rounded-[5px]'/>
        </div>
        <div className="flex flex-col gap-1 mb-2.5">
          <label htmlFor="">Email</label>
          <input onChange={InfoChange} type="email" placeholder='Your email' className='py-1 px-3 border rounded-[5px]'/>
        </div>
        <div className="flex flex-col gap-1 mb-2.5">
          <label htmlFor="">About yourself</label>
          <textarea onChange={InfoChange} name="aboutYourself" placeholder='Describe yourself' className='py-2 px-3 border rounded-[5px]' id=""></textarea>
        </div>
        <button onClick={InfoSend} className='py-2 px-3 rounded-[5px] border-none bg-blue-600 hover:bg-blue-800 text-white cursor-pointer '>Send info</button>
      </form>
    </div>
  )
}

export default App