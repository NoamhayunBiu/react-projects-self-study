// export const UserDetails = ({ name, isOnline }) => {
//     if (isOnline) {
//         return (
//             <div>
//                 <h3>{name}</h3>
//                 <span>Online</span>
//                 <p>Available for chat</p>
//                 <button>Send message</button>
//             </div>
//         )

//     }

// }


export const UserDetails = ({ name, isOnline, hideOffline }) => {
    if (hideOffline) {
        return null
    }

    return(
        <div>
            <h3>{name}</h3>
            <span>{isOnline? "Online":"Offline" }</span>
            {isOnline?(
                <button>Send Message</button>
            ):(
                <small>chack back later</small>
            )
            
            }
        
        </div>

    )
      
    

}
