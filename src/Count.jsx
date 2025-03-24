import { useState } from "react"

export default function Count(){

    const [run, setrun]=useState(0);

    const [six, sixRun]=useState(0);
 
    const handelSingel = () =>{
        // console.log('click singel')
        const upDate = run-1;
        setrun(upDate)
    }

    const handelFour =() =>{
      const upDate = run+4;
      setrun(upDate)
    }
    const handelSix =() =>{
      const upDate = run+6;
      const upsix = six+1;
      sixRun(upsix)
      setrun(upDate)
    }
    const handelReset =() =>{
      const upDate = run*0;
      setrun(upDate)
    }

  return(
    <div>
      <h2> Player : Bangla Batsman</h2>
      <h4> Six : {six}</h4>
      <h2> Score {run} : </h2>
      <button onClick={handelSingel}>Click 1  </button>
      <button onClick={handelFour}>Click 4 </button>
      <button onClick={handelSix}>Click 6 </button>
      <button onClick={handelReset}>Reset </button>
    </div>
  )
}