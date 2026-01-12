import React, { useState } from 'react'
import { useContext } from 'react'
import { Globalval } from '../../ContextApi/GlobalContext'

const NotebookForm = () => {
    let [inputone ,setinputone ,inputTwo ,setinputTwo , arr ,setarr ,hide ,sethide , openIndex ,setopenIndex , uphide ,setuphide , index ,setindex , filterval ,setfilterval , filterdarr ,setfilterdarr] = useContext(Globalval)
    function handleForm(){
      if(inputone === "" || inputTwo === ""){
        alert("Please fill in all fields")
      }
      else{
          setarr([...arr,{taskno : inputone , desc: inputTwo}])
          setfilterdarr([...arr,{taskno : inputone , desc: inputTwo}])
        setinputone("")
        setinputTwo("")
        
        // console.log(arr)
      }

    }
    function updateval(){
setuphide("block")
sethide("hidden")
if(index === null){
    return
} 
else if(inputone === "" || inputTwo === ""){
    alert("Please fill in all fields")
    setuphide("hidden")
    sethide("block")
    return
}
else{
arr[index].taskno = inputone
arr[index].desc = inputTwo
setarr([...arr])
setfilterdarr([...arr])
    setinputone("")
    setinputTwo("")
}

    
    }
    function Filterval(){
      if(filterval === ""){
        // setfilterdarr(arr)
        setfilterdarr([...arr])
        return
      }
 
 const Filtered = arr.filter((elem , index)=>{
  return elem.taskno.toLowerCase().includes(filterval.toLowerCase()) || 
  elem.desc.toLowerCase().includes(filterval.toLowerCase())
  
 })
setfilterdarr(Filtered)

    }      
  return (
    <>
    
    <div className='w-full flex justify-center items-center flex-col '>
      <div className='flex justify-center w-[100%] '>
                <input type="text" className=' m-1 py-4 w-[55%] px-3 font-bold rounded border border-white text-white' placeholder='filter :' value={filterval} onChange={(e)=>{setfilterval(e.target.value)
                   if (e.target.value === "") {
    setfilterdarr([...arr]);
  }
                }}/>
        <button className={`m-1 py-2 px-6 font-bold rounded border border-white text-white`} onClick={()=>{Filterval()}}>Filter</button><br />
      </div>
      <div className='w-[80%]  flex justify-center mt-3'>

        <input type="text" className='w-[35%] m-1 py-2 px-3 font-bold rounded border border-white text-white' placeholder='task no :' value={inputone} onChange={(e)=>{setinputone(e.target.value)}}/>
        <textarea  id="desc" className='w-[35%] m-1 py-2 px-3 font-bold rounded border border-white text-white'  placeholder='task description' value={inputTwo} onChange={(e)=>{setinputTwo(e.target.value)}}></textarea>
        <button className={`m-1 py-2 px-6 font-bold rounded border ${uphide} border-white text-white`} onClick={()=>{handleForm()}}>Submit</button>
        <button className={`m-1 py-2 px-6 font-bold rounded border ${hide} border-white text-white`} onClick={()=>{updateval()}}>Update</button>
        
      </div>
    </div>

    </>
  )
}

export default NotebookForm
