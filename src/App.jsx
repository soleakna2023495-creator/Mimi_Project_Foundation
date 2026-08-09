import { useEffect, useState } from 'react';
import './App.css'
import CounterComponent from "./components/CounterComponent";
// import Counter from './components/counter/Counter';
import ProductCardComponent from './components/hooks/ProductCardComponent';
import FooterComponent from './components/nav-footer/FooterComponent';
import HeroSection from './components/nav-footer/HeroSection';
import NavbarComponent from './components/nav-footer/NavbarComponent';
import { UserComponent } from './components/UserComponent'
import ProductComponent from './components/Ptoducts/ProductComponent';
// import { Suspense, lazy } from "react";
// import { DotLottieReact } from "@lottiefiles/dotlottie-react";
// import LoadingComponent from "./components/LoadingComponent";
import { Link } from 'react-router';
import { useGetAllProductsQuery } from './services/productApi';


// import  UseEffect from './components/UseEffect'

// function App() {

// const firstName = "Ekafe";
// let isSingle = false;

// return (
//   // jsx rul will be present here
//   // jsx will return only a single elemet which wrap all the element container
//   // cannot use if-else statement in return
//   // npm run dev: to run jsx (use local in broswer) 
//   <>
//   import UserComponent from UserComponent

// <UserComponent/>
//    <h1>My first name {firstName}</h1>
//    {
//     // syntax of ternry operator
//     // condition? expression_1(true) : expression_2(false)
//     isSingle ? (
//       <h1>Yes l am single</h1>
//     ):(
//       <h1>No l got married.</h1>
//     )
//    }
//   </>
// )

// const UserInfor = [
//   {name: "Koko",
//     gender: "Female",
//     position: "Manager"
//   },
//   {
//     name:"Jennei",
//     gender: "Female",
//     position:"singer"
//   },
//   {
//     name:"Taehyung",
//     gender:"Male",
//     position:"Singer"
//   }
// ]


// return (
//   <div className='bg-blue-300 items-center text-center text-3xl text-blue-900 p-5 m-10 border-0 rounded-4xl '>
//     {/* < NavbarComponent /> */}
//     {/* < HeroSection /> */}
//     {/* <FooterComponent /> */}
//     {/* <UserComponent 
//     name="Koko"
//     gender="Prefer not to say"
//     position="Manager"
//     />
//     <UserComponent 
//     name="Lily"
//     gender="Female"
//     position="Director"
//     />

//     {
//       UserInfor.map(
//         ({name,gender,position}) => (
//           <UserComponent
//           name={name}
//           gender={gender}
//           position={position}
//           />
//         )
//       )
//            } */}

//        {/* <Counter/> */}


//        <ProductCardComponent/>

//   </div>

// );


//   return (
//     <>
//       <UseEffect />
//     </>
//  );

// }




function App() {

  // const [products, setProducts] = useState([]);
  // useEffect(() => {
  //   async function fetchAllProducts() {
  //     const response = await fetch(`${import.meta.env.VITE_BASE_ISHOP_URL}/products`);
  //     const result = await response.json();
  //     setProducts(result?.content);
  //   }
  //   fetchAllProducts()

  // }, [])

  // calling get all products hook(use this one instead of featch)
  const { data, isLoading, error } = useGetAllProductsQuery([]);
  console.log(`===> Data: `, data);
  // console.log(`Data: ${data}`)

  // const ProductComponent = lazy(
  //   () => import("./components/products/ProductComponent"),
  // );

  return (
    //  jsx rule will be presented here
    <div >
      {/* <NavbarComponent /> */}

      <section className="container mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 p-4 gap-4">
        {/* renders product cards here */}

        {/* add loading */}
    
          {data?.content.map(
            ({ uuid, name, priceOut, thumbnail, category }) => (
              <Link key={uuid} to={`/product/${uuid}`}>
                <ProductComponent
                  title={name}
                  price={priceOut}
                  image={thumbnail}
                  category={category?.name}
                />
              </Link>
            ),
          )}
      
      </section>

      {/* <FooterComponent /> */}
    </div>
  )
}

export default App
