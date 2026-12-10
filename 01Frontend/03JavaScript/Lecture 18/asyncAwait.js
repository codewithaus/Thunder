 const orderDetail = {
    orderId: 12314,
    food: ["chicken Biryani","diet coke"],
    price: 900,
    payment_status: false,
    token_assign: false,
    restaurant_location: "New Delhi",
    customer_location: "Dwarka",
    delivered_order: false
}

function placeOreder(updatedValue){
    console.log(`Payment of rupees ${updatedValue.price} in progress...`);

   return new Promise((resolve, rejected) => {
        setTimeout(()=>{
        console.log(`Payment Done!`);
        updatedValue.payment_status = true;
        resolve(updatedValue);
        }, 1000)
    });
};

function prepareOrder(newUpdate){
    console.log(`Restaurant received the order from ${newUpdate.restaurant_location} and preparing ${newUpdate.food}`);

    return new Promise((resolve,reject) => {
        setTimeout(()=>{
        console.log("Your Order is Prepared now!");
        orderDetail.token_assign  = 123;
        resolve(newUpdate);
        }, 3000)
    });
    
};


function pickupOrder(updated_Object){
    console.log(`Delivery Boy is going to take your Order and your orderId is: ${updated_Object.orderId}`);

    return new Promise((resolve,reject) => {
        setTimeout(()=>{
        console.log("Delivery Boy has received your order and Your Order is on it's way to you stay tuned!!");
        resolve(updated_Object)
        }, 1000)
    })
};

function DeliverOrder(delivered){
    console.log(`Delivery boy has reached ${delivered.customer_location}`);

    return new Promise((resolve,reject) => {
        setTimeout(() => {
        console.log("Your Order has delivered!!");
        delivered.delivered_order = true
        resolve(delivered)
        }, 1000);
    });
};
// async function promise return karte hain452/+**/*/-


async function  order() {
    const p1 = await placeOreder(orderDetail);
    const p2 = await prepareOrder(p1);
    const p3 = await pickupOrder(p2);
    const p4 = await DeliverOrder(p3);
    
    console.log(p4);
}

order();