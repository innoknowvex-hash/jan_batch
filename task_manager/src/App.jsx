// how many pages-home,add,task and another view task by id
import Navbar from "./components/Navbar"
import {BrowserRouter,Routes,Route} from "react-router-dom"
import  Home from "./pages/Home"
import AddTask from "./pages/AddTask"
import TaskDetails from "./pages/TaskDetails"

function App(){

  return (
    <BrowserRouter>
    <Navbar/>
    <Routes>
      <Route path="/"   element={<Home/>}/> 
      <Route path="/add" element={<AddTask/>}/>
      <Route path="/task/:id" element={<TaskDetails/>}/>
    </Routes>
    
    </BrowserRouter>
  )
}

export default App