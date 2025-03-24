import { useState } from "react"

export default function ShowHide(){
    const [text , setText] = useState();
  const handelShow= () => {
    setText('Hello, React Learner!')
  }
  const handelHide= () => {
    setText('')
  }

  return(
    <div>
      <h3>  {text}</h3>
       <button onClick={handelShow}> Show</button>
       <button onClick={handelHide}> Hide</button>
    </div>
  )
}