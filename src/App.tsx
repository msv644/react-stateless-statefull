import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
// import Button from './components/Button'
import  InstagramCard  from './components/InstagramCard'

function App() {

  return (
      <div className='mx-auto flex flex-col justify-center max-w-sm pb-12'>
        <h1 className='text-center text-2xl font-bold my-12 text-black'>
          Instagram Card
        </h1>

        <InstagramCard />
      </div>
  )
}

export default App
