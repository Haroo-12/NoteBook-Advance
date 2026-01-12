import React, { useContext, useState } from 'react'
import { Globalval } from '../../ContextApi/GlobalContext'

const NotebookItem = () => {
let [inputone, setinputone, inputTwo, setinputTwo, arr, setarr , hide , sethide , openIndex ,setopenIndex , uphide ,setuphide ,index ,setindex ,filterval ,setfilterval , filterdarr ,setfilterdarr] = useContext(Globalval)

// let [hide , sethide] = useState("block")
// let [hide ,sethide] = useState("hidden")
// let [readmore ,setreadmore] = useState("readme")
// let [ logval ,setlogval] = useState(false)
function LogicsVal(elem){
  const realIndex = arr.findIndex(item =>
    item.taskno === elem.taskno &&
    item.desc === elem.desc 
  )
  // console.log(elem.taskno ,elem.desc)
  console.log(realIndex)
  arr.splice(realIndex,1)
  setarr([...arr])
  setfilterdarr([...arr])
}
function EditVal(elem){
  const realIndex = arr.findIndex((item) =>{
    return item.taskno === elem.taskno && item.desc === elem.desc
  })
setinputone(arr[realIndex].taskno)
setinputTwo(arr[realIndex].desc)
sethide("block")
setuphide("hidden")
setindex(realIndex)
// setfilterdarr([...arr])
}
  return (
    <>
    <div className='w-full flex flex-wrap justify-center'>
{filterdarr.map((elem ,index )=>{

    return(
        <div  key={index} >
          
          <div className="border-2 bg-amber-300 rounded p-4 m-4 border-white">
   <div className={`w-[300px] h-[150px] ${openIndex === index ? "overflow-visible h-auto" : "overflow-hidden" } overflow-hidden  `}>
      <h1 className=' font-bold'>NoteBook No : {elem.taskno}</h1> 
      <p>{elem.desc}</p>

      </div>
              <button className='py-3 px-4  border border-amber-50 rounded bg-amber-200 m-1' onClick={()=>{LogicsVal(elem)}}>
    delete
  </button>
                <button className='py-3 px-4 border border-amber-50 rounded bg-amber-200 m-1' onClick={()=>{EditVal(elem)}}>
   Edit
  </button>
      {
elem.desc.length>200 &&( 
      <button className={`border border-amber-50 px-4 py-3 rounded m-1 `} 
      onClick={()=>{setopenIndex(openIndex === index ? null : index)}}> 
        {openIndex === index ? 'seeless' : 'readmore'} </button>
)
}

          </div>

        </ div>
    
    )

})}

    </div>
    </>
  )
}

export default NotebookItem
