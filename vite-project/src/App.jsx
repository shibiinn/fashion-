import React from 'react'
import New from './New'
import About from './About'
import Main from './Mainn'
import {BrowserRouter,Routes,Route} from 'react-router-dom'
import Home from './Home'

function App() {

  // const arr =[apple,wdja,iwdjuan]
  const user =[
    {
    name:"user1",
    place: "mlp"
  },
  {
    name:"user2",
    place: "pkd"
  },
  {
    name:"user3",
    place: "abc"
  },
  {
    name:"user4",
    place: "def"
  }
]
  return (

   
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<New/>}/>
        <Route path='/about' element={<About/>}/>
        <Route path='/new' element={<New/>}/>
        <Route path='/mainn' element={<Main/>}/>
        <Route path='/home' element={<Home/>}/>
      </Routes>
    </BrowserRouter>
    
  )
}

export default App