
function Sum({num}){

    // let sum = 0;
    // for(let i = 0;i <= props.num;i++){
    //     sum+=i;
    // }

    return(
        <>
            <h1>My total sum is: {num>=0? (num*(num+1)/2) : (-num*(num-1)/2)}</h1>
        </>
    )
}

export default Sum