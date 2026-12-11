"use client"
import React, { useEffect, useState } from 'react'
import clientaxios from './axiosinstance';
import { FaHeart } from "react-icons/fa";


function TestComp() {

  
    


     const [listdata , setlistdata] = useState([]);
    
    
          const GetData = async () => {
          
             try {
          
               const res = await clientaxios.get(`/api/admin/products/product-listnextjstest`);
          
              if (res.data.success) {
          
                  setlistdata(res.data.Data);
          
              }
          
              
             } catch (error) {
          
              if(error.response) {
          
                  alert(error.response.data.msg)
              } else {
          
                  alert('Server is not responding')
              }
              
             }
          }
    
        
    
          useEffect(() => {
          
              GetData();
            
             
          
          },[])
    console.log('listdata' , listdata)

  return (
   <>
 <div>
   {
    listdata.map((data) => (
         <div key={data.id}>
            
        <h6>wishlistid: 
            {
                data.WishlitId ? <FaHeart style={{color: "red"}}/> : <FaHeart style={{color: "green"}}/>
            }</h6>
        <h6>ProductName: {data.ProductName}</h6>
    </div>
    ))
   }
 </div>
   </>
  )
}

export default TestComp
