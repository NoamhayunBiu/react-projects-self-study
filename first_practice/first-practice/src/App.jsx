import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { UserCard } from './UserCard'
import { UserDetails } from '../../../my-first-project/src/UserDetails'
import { ProductDetails } from './ProductDetails'
import { ProductCard } from './ProductCard'


function App() {

  return (
    <>
    <ProductCard name= "noam" price = {100} categories={["game", "play"]} isInStock = {true} />
    <UserCard name = "Noam Hayub" position="QA" email= "noam.hayub@gmail.com" isActive={false}/>
    </>
  )
}

export default App
