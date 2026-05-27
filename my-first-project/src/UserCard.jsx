import { UserInfo } from "./UserInfo"

export const UserCard=(name, age, city, email)=>{
    return(
        <div>
            <h2>User Details</h2>
            <UserInfo name = {name} age = {age} city= {city} email={email}/>
        </div>
    )

}

// import { UserInfo } from "./UserInfo"

// export const UserCard=(props)=>{
//     return(
//         <div>
//             <h2>User Details</h2>
//             <UserInfo {...props}/>
//         </div>
//     )

// }