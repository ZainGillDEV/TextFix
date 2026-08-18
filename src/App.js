// import logo from './logo.svg';
import './App.css';
import Forms from './Components/Forms';
import Navbar from './Components/Navbar';
import About from './Components/About';
import Alert from './Components/Alert';
import React,{useState} from 'react'
import{
  BrowserRouter as Router,
  Routes,
  Route,
  Link,
} from "react-router-dom";



function App() {
  const [alert,setAlert]=useState()

 const alert1=(message,type)=>{
  setAlert({
    msg:message,
    typ:type
  })
  setTimeout(() => {
    setAlert(null)
  }, 3000);
 }

  const [darkMode,setDarkMode]=useState('dark')
  const toggleMode = () => {
    if (darkMode === 'light') {
        setDarkMode('dark')
        document.body.style.backgroundColor = 'black'
        alert1("Dark mode has been enabled","success")
    } else {
        setDarkMode('light')
        document.body.style.backgroundColor = 'white'
        alert1("Light mode has been enabled","success")
    }
}


  return (
  <>
    <Router>
      <Navbar
        darkMode={darkMode}
        toggleMode={toggleMode}
        title="TextFix"
      />

      <Routes>
        <Route
          path="/"
          element={<Forms label="Enter Your Text Here" />}
        />

        <Route
          path="/about"
          element={<About />}
        />
        
      </Routes>

      {alert && <Alert alert={alert} />}
    </Router>
  </>
);
  
  
}

export default App;
