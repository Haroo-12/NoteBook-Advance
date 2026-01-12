import React, { createContext, useState } from 'react'
export let Globalval = createContext() 
const GlobalContext = (props) => {
       let [inputone, setinputone] = useState("")
       let [inputTwo ,setinputTwo] = useState("")
        let [ hide , sethide] = useState("hidden")
        let [uphide ,setuphide] = useState("block")
        let [index ,setindex] = useState(null)
let [openIndex ,setopenIndex] = useState(null)
let [filterval ,setfilterval] = useState("")
   let [filterdarr ,setfilterdarr] = useState([])

       let [arr ,setarr] = useState([])
  return (
    <div>
      <Globalval.Provider value={[inputone, setinputone, inputTwo, setinputTwo, arr, setarr , hide , sethide , openIndex ,setopenIndex ,uphide ,setuphide , index ,setindex , filterval ,setfilterval , filterdarr ,setfilterdarr]}>
        {props.children}
      </Globalval.Provider>
    </div>
  )
}

export default GlobalContext
