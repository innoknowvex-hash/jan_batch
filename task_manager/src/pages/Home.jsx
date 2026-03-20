import React, { useEffect, useMemo, useState,useCallback } from 'react'
import { Link } from 'react-router-dom';

const Home = () => {
const [tasks,setTasks]=useState([]);
const [search,setSearch]=useState("")

useEffect(()=>{
    fetch("https://jsonplaceholder.typicode.com/todos?_limit=20")
    .then((r)=>r.json())
    .then((data)=>setTasks(data))
    console.log("excuted");
    
},
[])

const filterdata=useMemo(()=>{
   return tasks.filter(t=>t.title.toLowerCase().includes(search.toLowerCase()));
},[search,tasks])

 const handleDelete = useCallback((id) => {
    setTasks(prev => prev.filter(task => task.id !== id));
  }, []);

  return (
    <div>
        <input placeholder='search by title'
        value={search}
        onChange={(e)=>setSearch(e.target.value)}/>
      {
        filterdata.map(task=>(
            <div>
                <ul>
                  <li> <Link to={`/task/${task.id}`}>{task.title}</Link> </li>
                   <button onClick={() => handleDelete(task.id)}>Delete</button>
                </ul>
               
            </div>
        ))
      }
    </div>
  )
}

export default Home

//https://jsonplaceholder.typicode.com/todos