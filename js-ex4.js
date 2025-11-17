const cart = [
{ item: "노트북", price: 1200000, quantity: 1 },
{ item: "마우스", price: 35000, quantity: 2 },
{ item: "키보드", price: 89000, quantity: 3 }
];

console.log("=== 원본 장바구니 ==");
console.log(cart);

let newCart=[];
for(p of cart){
    let o={item:p.item,total: p.price*p.quantity};
    newCart.push(o);
}

console.log("=== for ... of 새로운 장바구니 ===");
console.log(newCart);

newCart=[];
cart.forEach(p=>{
    let o={item:p.item,total: p.price*p.quantity};
    newCart.push(o);
})

console.log("=== forEach 새로운 장바구니 ===");
console.log(newCart);

newCart=[];
newCart=cart.map(p=>{
    return{item:p.item, total:p.price*p.quantity}});
console.log("=== map 새로운 장바구니 ===");
console.log(newCart);