import { useEffect, useState } from "react";


function App(){
  
  const [user, setUser] = useState([]);
  const [count, setCount] = useState(10);
  
  useEffect(()=>{

    async function github(){
      const response = await fetch(`https://api.github.com/users?per_page=${count}`);
      const data = await response.json();
      setUser(data);
      console.log(data);
    }

    github();
  },[count]);


  return(
    <>
      <h1>GitHub Users Profile:</h1>
      <input type="number" value={count} style={{fontSize:"50px", padding:"5px"}} onChange={(e)=>setCount(e.target.value)} />
      <div>
        {
          user.map((u) => <img src={u.avatar_url} height={"250px"} width={"250px"} />)
        }
      </div>
    </>
  )

}

export default App;