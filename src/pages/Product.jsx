import { useEffect, useState } from "react";
import { useParams } from "react-router";
import DetailProductComponent from "../components/Ptoducts/DetailProductComponent";
import RTKProductComponent from "../components/Ptoducts/RTKProductComponent";
import { useGetProductByUuidQuery } from "../services/productApi";

// export default function Product() {
//     const [detailProduct, setDetailProduct] = useState({});

//     const { uuid } = useParams();

//     // useEffect(() => {
//     //   async function fetchingProductDetail(){
//     //      const response = await fetch(
//     //         `${import.meta.env.VITE_BASE_ISHOP_URL}/products/${uuid}`,
//     //     );
//     //     console.log(`==> REsponse: ${response}`)
//     //     const singleProduct = await response.json();
//     //     setDetailProduct(singleProduct);
//     //   }
//     //   fetchingProductDetail();
//     // }, [uuid]);

//     const { data } = useGetProductByUuidQuery(uuid);

//     const { name, description, thumbnail, priceOut } = detailProduct;
//     return (
//         <section>
//             {/* RTK CRUD */}
//             <RTKProductComponent />
            
//             <DetailProductComponent
//                 title={data?.name}
//                 description={data?.description}
//                 thumbnail={data?.thumbnail}
//                 price={data?.priceOut}
//             />
//         </section>
//     );
// }




export default function Product() {
  const { uuid } = useParams();
  console.log(`==> uuid: ${uuid}`);
  const { data } = useGetProductByUuidQuery(uuid);

  // const { name, description, thumbnail, priceOut } = data;
  return (
    <section>
      {/* RTK CRUD */}
      <RTKProductComponent />

      <DetailProductComponent
        title={data?.name}
        description={data?.description}
        thumbnail={data?.thumbnail}
        price={data?.priceOut}
      />
    </section>
  );
}