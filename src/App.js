import logo from './logo.svg';
import './App.css';
import Greet from './Components/Greet';
import Welcome from './Components/Welcome';
import Hello from './Components/Hello';
import HelloMessage from './Components/HelloMessage';
import Class from './Components/Class';
import Student from './Components/Student';
import Employee from './Components/Employee';
import Customer from './Components/Customer';
import ClassComp from './Components/ClassComp';
import FuntionalComp from './Components/FuntionalComp';

import Click from './Components/Click';
import EventBind from './Components/EventBind';
import ParentComponent from './Components/ParentComponent';
import Component1 from './Components/Component1';
import Component2 from './Components/Component2';
import Students from './Components/Students';
import StyleComponent from './Components/StyleComponent';
import Learn from './Components/Learn';
import UScomponent from './Components2/UScomponent';
import ObjectComponent from './Components2/ObjectComponent';
import USArray from './Components2/USArray';
import ClassState from './Components2/ClassState';
import FunctionState from './Components2/FunctionState';
import FunctionEffect from './Effects/FunctionEffect';
import CompA from './Context/CompA'
import { createContext } from 'react';
import Controlled from './Forms/Controlled'
import ControlledFunction from './Forms/ControlledFuntion';
import MultipleInputs from './Forms/MultipleInputs';
import MultipleFunction from './Forms/MultipleFunction';
import FuntionInput from './Forms/FuntionInput';
import CheckBox  from './Forms/CheckBox';
import RefComponent from './Uncontrolled/RefComponent';
import FunctionInput from './Refs/FunctionInput';

// let a = 'Viloo'

// 1. Condtional Rendering using if else

// function App(){
//   const name = 'Rohon';
//   if(name==='Rohan'){
//     return <Component1 />
//   }else{
//     return <Component2 />
//   }
// }

// // 2. conditional rendering using && loic operator
// function App(){
//   const name = 'Rohan';
//   return(
//     <div>
//       {name ==='Rohan' && <h1>Hi Rohan</h1>}
//     </div>
//   )
// }

// 3. conditional rendering using ternary operator
// function App(){
//   const name = 'Rohan';
//   const age = 3;
//   return(
//     <div>
//       {age >=18 ? <h1>You are Eligible</h1> : <h1>you are not eligible</h1>}
//     </div>
//   )
// }

export const NameContext = createContext();


function App() {
  return (
    <div>
{/* 
          <Greet />
          <Welcome/>
          <Hello/>
          <HelloMessage name='Ravi' age='25'/>
          <HelloMessage name='Vilu' age='23'/>
          <Class name={a} age='23'/>  
          <Class name='ashwin' age='32'/>
          <Class name='virat' age='35'/>
          <Student name= 'Aryan'/>
          <Student/>
          <Student/>



          <Employee name='Virat'/> */}
          {/* <Customer  name='Ravi' age='25'/> */}

        {/* <div className='row'>
          <ClassComp/>
          <FuntionalComp/>
        </div> */}

          {/* <Click name='Rohan'/> */}

          {/* <EventBind/> */}
          {/* <ParentComponent/> */}
          {/* <Students /> */}
{/* 

          <StyleComponent check={true}/> */}

          {/* <Learn /> */}

          {/* <UScomponent/> */}
          {/* <ObjectComponent/>
           */}

          {/* <USArray/> */}
          {/* <ClassState/> */}
          {/* <FunctionState/> */}
          {/* <FunctionEffect/> */}
          

       
          {/* <NameContext.Provider value={'Rohan'}>              <CompA/>
          </NameContext.Provider> */}


          {/* <Controlled/> */}
          {/* <ControlledFunction/> */}

          {/* <MultipleInputs/> */}
          {/* <MultipleFunction/> */}
          {/* <FuntionInput/> */}
          {/* <CheckBox/> */}
          {/* <RefComponent/> */}

          {/* <RefComponent/> */}

          <FunctionInput/>




    </div>
  );
}

export default App;
