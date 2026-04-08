import { useState } from "react"



const Products = () => {

    const [products, setProducts]  = useStade([])

    

    fetch("https://fakestoreapi.com/products/")
    .then(res=> res.json())
    .then((data)=>{
    console.log(data)
    setProducts(data)


    })



    return (
<>
<h1>Produtos</h1>




</>

 


    )
   


}

export default Products