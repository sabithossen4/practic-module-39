import { use } from "react"
import User from "./User";

export default function Users({fetchUsers}){
  const users = use(fetchUsers);
  console.log(users)
  return(
    <div>
       <h3>  </h3>
       {
        users.map(user => <User key={user.id} user={user}></User> )
       }
    </div>
  )
}