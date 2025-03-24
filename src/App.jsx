import { Suspense } from 'react';
import './App.css'
import Count from './Count'
import ShowHide from './Show-Hide'
import Users from './Users'

const fetchUsers = fetch('https://jsonplaceholder.typicode.com/users')
.then(res=> res.json());

function App() {
 

  return (
    <>
      
      <h1>Vite + React</h1>

      <Suspense fallback={<h4>Loading...</h4>}>
        <Users fetchUsers={fetchUsers}></Users>
      </Suspense>

      <ShowHide></ShowHide>

      <Count> </Count> 
      
    </>
  )
}

export default App
