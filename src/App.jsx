import React, { useContext } from 'react'
import { Globalval } from './ContextApi/GlobalContext'
import Content from './Pages/Content'

const App = () => {
  let [value, setvalue] = useContext(Globalval)
  return (
    <div>
      <Content/>
      
      {/* <h1>Hello World {value}</h1> */}
    </div>
  )
}

export default App
