import React from "react";


const Prime = React.memo(({num})=>{

    function calculatePrimeNumber(){
    let TotalPrime = 0;
    
    if(num>1)
      TotalPrime++;

    for(let i = 3;i<=num;i++){
      TotalPrime++;
      for(let j = 2;j<i;j++){
        if(i%j==0){
          TotalPrime--;
          break;
        }
      }
    }

    return TotalPrime;
  }

  return(
    <>
        <h3>Total Prime number: {calculatePrimeNumber()}</h3>
    </>
  )
});

export default Prime;