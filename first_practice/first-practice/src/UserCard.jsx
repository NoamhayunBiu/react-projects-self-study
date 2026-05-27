export const UserCard=({name, position, email, isActive})=>{
    return(
        <>
        <h2>User Card</h2>
        <p>Name: {name}</p>
        <p>Position: {position}</p>
        <p>Email: {email}</p>
        <p>Status: {isActive? "Active": "InActive"} </p>
        {isActive? null: <p>User is Inactive</p>}
        </>
    )
}