// Callback Hell 
// First Principle: DRY, Code Readable

// zomato application
// placeOrder
// prepareOrder
// pickupOrder
// DeliverOreder


const orderDetail = {
    orderId: 12314,
    food: ["chicken Biryani","diet coke"],
    price: 900,
    payment_status: false,
    token_assign: false,
    restaurant_location: "New Delhi",
    customer_location: "Dwarka"
}

function placeOreder(orderDetail, callback){
    console.log(`Payment of rupees ${orderDetail.price}`);

    setTimeout(()=>{
        console.log(`Payment Done!`);
        orderDetail.payment_status = true;
        callback(orderDetail);
    }, 1000)
};

function prepareOrder(orderDetail, callback){
    console.log(`Restaurant received the order from ${orderDetail.restaurant_location} and preparing ${orderDetail.food}`);

    setTimeout(()=>{
        console.log("Your Order is Prepared now!");
        orderDetail.token_assign  = 123;
        callback(orderDetail);
    }, 3000)
};


function pickupOrder(orderDetail, callback){
    console.log(`Delivery Boy is going to take your Order and your orderId is: ${orderDetail.orderId}`);

    setTimeout(()=>{
        console.log("Delivery Boy has received your order and Your Order is on it's way to you stay tuned!!");
        callback(orderDetail);
    }, 1000)
};

function DeliverOrder(orderDetail){
    console.log(`Delivery boy has reached ${orderDetail.customer_location}`);

    setTimeout(() => {
        console.log("Your Order has delivered!!");
    }, 1000);
};



placeOreder(orderDetail,(orderDetail)=>{
    prepareOrder(orderDetail,(orderDetail)=>{
        pickupOrder(orderDetail,(orderDetail)=>{
            DeliverOrder(orderDetail);
        });
    });
});
