// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'
// import Welcome from './Welcome'
// import Button from './Button'


// function App() {
//   return (
//     <div>
//       <h1>My first REACT project</h1>
//       <Welcome/>
//       <Button/>
//     </div>
//   )
// }

// export default App 


import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import {Welcome} from './Welcome'
import {Button} from './Button'
import { Hello } from './Hello'
import { Product } from './product'
import { Greeting } from './Greeting'
import { UserDetails } from './UserDetails' 
import { ProductList } from './ProductList'

function App() {
  return (
    <div>
      <Product title= "TV" price = {100}/>
      <Product title= "RADIO" price = {20}/>
      <Product title= "PHONE" price = {250}/>

      <UserDetails name = "Noam hayun" isOnline={true}/>
      <UserDetails name = "Meytav hayun" isOnline={false} hideOffline = {true}/>
      <Product title = "first product" price ={1200} inStock = {true} categories = {["Electronics","Computer"]}/>
       <Hello/>
      <Welcome/>
      <Button/>
    </div>
  )
}

export default App 
