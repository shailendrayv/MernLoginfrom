import React from 'react'
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { handleSuccess } from '../Utils';
import { ToastContainer } from "react-toastify";


function Home() {

   const [user, setUser] = useState('');
   const [products, setProducts] = useState('');

   const navigate = useNavigate();


   useEffect(() => {
      setUser(localStorage.getItem('user'))
   }, []);

   const handleLogout = () => {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      handleSuccess("Logout successful");
      setTimeout(() => {
         navigate('/login');
      }, 1000)
   }

   const fectchProducts = async () => {
      try {
         const url = "http://localhost:5000/products";
         const headers = {
            headers: {
               "Authorization": localStorage.getItem("token")
            }
         };
         const response = await fetch(url, headers);
         const data = await response.json();
         console.log(data);
         setProducts(data);
      } catch (err) {
         console.log(err);
      }
   }



   useEffect(() => {
      fectchProducts();
   }, [])




   return (
      <div>
         <h1>Welcome {user}</h1>
         <button onClick={handleLogout}>Logout</button>
         <div>
            {
               products && products?.map((item,index) => (
                     <ul key={index}>                  
                        <span>{item.name} : {item.price}</span>
                     </ul>
                    
               ))
            }
         </div>
         <ToastContainer />
      </div>
   )
}

export default Home;
