// // no useEffect hook

// import { useEffect, useState } from "react";

// export default function ProductCardComponent(){
//     const [products, setProducts] = useState([]);

//     // fetch data from api

//     const fetchData = async() => {
//         const respone = await fetch(`${import.meta.env.VITE_BASE_ISHOP_URL}/products`);
//         const data = await respone.json();
//         setProducts(data.content);
//     }

//     // appy useEffect to handle fetching data from api
//     useEffect(() => {
//         fetchData();
//     }, []); //empty-array depencies

//     return (
//         <div>
//             {
//                 products.map(
//                     (pro) => {
//                         return <h1>{pro.name}</h1>
//                     }
//                 )
//             }
//         </div>
//     )
// }


import React from 'react'

export default function ProductCardComponent() {
  return (
    <div>
      
    </div>
  )
}