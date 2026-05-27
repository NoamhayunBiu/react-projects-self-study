import { ProductDetails } from "./ProductDetails"

export const ProductCard =(props)=> {
    return(
        <div className="card">
            <h2>Product</h2>
            <ProductDetails {...props}/>
        </div>
    )
}