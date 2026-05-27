export const ProductDetails = (name, price, categories, isInStock) => {
    return(
        <>
        <h2>Product Details:</h2>
        <p>Name: {name}</p>
        <p>Price: {price}</p>
        <p>Categories: {categories}</p>
        <p>Is in stock? {isInStock}</p>
        </>

 )
}