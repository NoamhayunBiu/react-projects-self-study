import { Product } from "./product"

export const ProductList=(title, price)=>{
    return(
        <div>
            <h3>product list:</h3>
            <Product title={title} price = {price}/>

        </div>
    )

}