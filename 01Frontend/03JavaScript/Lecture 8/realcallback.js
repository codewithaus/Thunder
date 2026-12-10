// zomato ke saath bllinkit ka merger ho gaya


function zomatoRestaurant(){
    console.log("Restaurant is preparing the order");
}


function blinkitwarehouse(){
    console.log("Packing the order for user");
}


function payment(amount,callBack){
    console.log(amount, "Payment is happenning");
    console.log("Payment is done");
    callBack();
}


payment(500,zomatoRestaurant);
payment(500,blinkitwarehouse);