import { Product } from "./Product"

export const ProductList =(name, price, category, isInStock)=>{
    return(
        <>
        <h1>Our Products</h1>
        <Product name = {name} price = {price} category={category} isInStock={isInStock}/>

        </>
    )
}