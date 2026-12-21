import { useState } from 'react'

import './App.css'
import Navbar from './components/Navbar'
import Student from './components/Student'
import StringsProsps from './components/StringsProsps'
import NumberProps from './components/NumberProps'
import BoolemProps from './components/BoolemProps'
import ArrayProp from './components/ArrayProp'
import ObjectProps from './components/ObjectProps'
import FunctionProps from './components/FunctionProps'
import ChildrenProps from './components/ChildrenProps'
import Counter from './components/Counter'
import Password from './components/Password'
import InputLabel from './components/InputLabel'
import FormSumitting from './components/FormSumitting'
import LoginStatus from './components/LoginStatus'
import Notification from './components/Notification'
import ShareNameInput from './components/ShareNameInput'
import DisplayShare from './components/DisplayShare'
import DisplayShareCounter from './components/DisplayShareCounter'
import ShareCounterButton from './components/ShareCounterButton'
import MultipleStateRegsterForm from './components/MultipleStateRegsterForm'
import FruitArray from './components/FruitArray'
import AddFruitArray from './components/AddFruitArray'


function App() {
  const [name ,setName]=useState("")
  const [count , setCount] = useState(0)

  function handleClick(){
    alert("Button is clicked!!!!")
  }
 
  


  return (
    <>
      {/* <Navbar />
      <StringsProsps
      name ="bebas"
      />
    

      
      <Student
        name="pramod"
        age={23}
        course="react js"
      />
       <Student
        name="beba"
        age={20}
        course="react js"
      />
      <FunctionProps 
      handleClick ={handleClick}
      />
      <NumberProps
      age ={23}
      marks ={24}
      />

      <BoolemProps
      isActive={true}
      isPass={false}
      isAvilable={true}
      />

      <ArrayProp 
       skills = {["html","CSS","REACT"]}
      />

      <ObjectProps
      student ={
        {name:"pramod ghimire",
        age:"23"}
      }
      />
      <FunctionProps 
      handleClick ={handleClick}
      />

      <ChildrenProps>
        <h3>pramod ghimmire</h3>
        <p>Teaching the react</p>
        <button>read more</button>
      </ChildrenProps>

      <ChildrenProps>
        <h3>Bebas pandey</h3>
        <p>CEO of media Team</p>
        <button>read more</button>
      </ChildrenProps> */}


      {/* <FormSumitting />


      <Counter/> */}
       <DisplayShareCounter
      count ={count}
      />
      <ShareCounterButton
      count={count}
      setCount={setCount}
      />

      <LoginStatus/>

      <Notification/>

      <ShareNameInput
      name={name}
      setName={setName}/>

      
      <DisplayShare name={name}/>

      <MultipleStateRegsterForm/>

     
      {/* <Password/>

      <InputLabel /> */}


      <FruitArray/>
      <AddFruitArray/>

      
      

    </>

  )
}

export default App
