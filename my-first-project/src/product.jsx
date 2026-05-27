export const Product =({title, price})=>{
    return (
        <div>
        <h3>{title}</h3>
        <p>Price: {price}$</p>
        {/* <p>In stock: {props.inStock ? "Yes" : "No"}</p> */}
        {/* <p>Categories: {props.categories.join(", ")}</p> */}
        </div>
    ) 
}