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

let a = 'Viloo'

function App() {
  return (
    <div className="main">
      <h1>
        Assignment-2 Counter Application
      </h1>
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

        <div className='row'>
          <ClassComp/>
          <FuntionalComp/>
        </div>

      
    </div>
  );
}

export default App;
