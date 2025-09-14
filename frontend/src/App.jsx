
import './App.css'
import { Navigate, Route , Routes, } from "react-router-dom";
import Login from './pages/Login'
import Signup from './pages/Signup'
import Home from './pages/Home'
import { useState } from 'react';
import RefreshHandler from './RefreshHandler';


function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const PrivateRoute = ({ elenemt }) => {
    return isAuthenticated ? elenemt : <Navigate to="/login" />
  }




  return (
    <div className="App">
      <RefreshHandler setIsAuthenticated={setIsAuthenticated} />
      <Routes>
        <Route path="/" element={<Navigate to="/login"  />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/home" element={<PrivateRoute elenemt={<Home />}/>} />
        <Route path="*" element={<Navigate to="/login" /> }/>

      </Routes>
    </div>
  )
}

export default App
