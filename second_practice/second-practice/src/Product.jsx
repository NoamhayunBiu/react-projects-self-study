import './Product.css'
export const Product =({name, price, category, isInStock}) =>{
    return(
        <div className="product">
            <p>Product Name: {name} </p>
            <p>price: {price}$</p>
            <p>Category: {category}</p>
            <p>Status: {isInStock? "In stock" : "out of stock"}</p>
            {isInStock? (
                <button className='productButton'>Buy Now!</button>
            ) : (null)}
        </div>
    )
}