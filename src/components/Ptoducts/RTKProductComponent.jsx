
// import React from 'react'

import { useParams, useSearchParams } from "react-router";
import { useAddNewProductMutation, useDeleteProductByUuidMutation, useUpdateProductByUuidMutation } from "../../services/productAPI"


export default function RTKProductComponent() {
    //    create product
    const [createProductRequest, { data }] = useAddNewProductMutation();
    // update prduct
    const [updateProductRequest, { data: UpdateProductRespone }] = useUpdateProductByUuidMutation();
    // delete product
    const [deleteProductRequest, { data: deleteProductRespone }] = useDeleteProductByUuidMutation();



    // mock create product
    const newProduct = {
        "name": "Soleakna MacBook Air M3",
        "description": "A lightweight and powerful laptop with Apple M3 chip, ideal for programming, study, business, and creative work.",
        "computerSpec": {
            "processor": "AMD Ryzen 7 7735HS",
            "ram": "16GB DDR5",
            "storage": "512GB NVMe SSD",
            "gpu": "NVIDIA GeForce RTX 4060 8GB",
            "os": "Windows 11 Home",
            "screenSize": "15.6 inch FHD 144Hz",
            "battery": "90Wh"
        },
        "stockQuantity": 15,
        "priceIn": 1100,
        "priceOut": 1399,
        "discount": 5,
        "color": [
            {
                "color": "Midnight",
                "images": [
                    "https://example.com/macbook-midnight-1.jpg",
                    "https://example.com/macbook-midnight-2.jpg"
                ]
            },
            {
                "color": "Silver",
                "images": [
                    "https://example.com/macbook-silver-1.jpg",
                    "https://example.com/macbook-silver-2.jpg"
                ]
            }
        ],
        "thumbnail": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTj6UsbvPDDkvde3Do__w2uxWI5ty0L-vI3VVOvG4V5bQ&s=10",
        "warranty": "1 Year",
        "availability": true,
        "images": [
            "https://example.com/macbook-1.jpg",
            "https://example.com/macbook-2.jpg",
            "https://example.com/macbook-3.jpg"
        ],
        "categoryUuid": "462d9f60-8346-45ab-b8b3-a597d240965b",
        "supplierUuid": "a34496d2-370e-4332-8c6d-b4a6bc069bf1",
        "brandUuid": "8f2e3bcb-bb0b-45a1-b9bc-1d43f08f0ddb"
    }


    const updateProduct = {
        "name": "Soleakna-168 MacBook Air M3",
        "description": "A lightweight and powerful laptop with Apple M3 chip, ideal for programming, study, business, and creative work.",
        "stockQuantity": 15,
        "priceIn": 1100,
        "priceOut": 1399,
        "discount": 5,
        "color": [
            {
                "color": "Midnight",
                "images": [
                    "https://example.com/macbook-midnight-1.jpg",
                    "https://example.com/macbook-midnight-2.jpg"
                ]
            },
            {
                "color": "Silver",
                "images": [
                    "https://example.com/macbook-silver-1.jpg",
                    "https://example.com/macbook-silver-2.jpg"
                ]
            }
        ],
        "thumbnail": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTj6UsbvPDDkvde3Do__w2uxWI5ty0L-vI3VVOvG4V5bQ&s=10",
        "warranty": "1 Year",
        "availability": true,
        "images": [
            "https://example.com/macbook-1.jpg",
            "https://example.com/macbook-2.jpg",
            "https://example.com/macbook-3.jpg"
        ],
        "categoryUuid": "462d9f60-8346-45ab-b8b3-a597d240965b",
        "supplierUuid": "a34496d2-370e-4332-8c6d-b4a6bc069bf1",
        "brandUuid": "8f2e3bcb-bb0b-45a1-b9bc-1d43f08f0ddb"
    }

    const { uuid } = useParams()
    // create product function
    async function createProductFunction() {
        createProductRequest({
            createProduct: newProduct
        });
    }


    // update product function
    async function updateProductFunction() {
        updateProductRequest({
            updateProduct: updateProduct,
            uuid: uuid,
        });
    }


    // delete product Function
    async function deleteProductFunction() {
        deleteProductRequest({
            uuid: uuid,
        });
    }


    return (
        <div className="flex gap-4 p-4">
            {/* create */}
            <button className="border p-4 rounded bg-green-500 text-white" 
            onClick={() => createProductFunction()}
            >Create Producr</button>
            {/* update */}
            <button className="border p-4 rounded bg-yellow-500 text-white" 
            onClick={() => updateProductFunction()}
            >Update Producr</button>
            {/* delete */}
            <button className="border p-4 rounded bg-red-500 text-white" 
            onClick={() => deleteProductFunction()}
            >Delete Producr</button>
        </div>
    )
}
