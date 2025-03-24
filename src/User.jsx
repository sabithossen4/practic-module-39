

export default function User({user}){
  console.log(user);
  
  return(
    <div className="card">
      <h2> Name : {user.name} </h2>
      <h2>  Company Name : {user.company.name} </h2>
      <h2> City : {user.address.city} </h2>
    </div>
  )
}