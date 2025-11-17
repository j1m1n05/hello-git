const cart=[
    { item: "노트북", price: 1200000, quantity: 1 },
    { item: "마우스", price: 35000, quantity: 2 },
    { item: "키보드", price: 89000, quantity: 3 }

]

function applyDiscount(product){
    product.price*=0.9;
}

console.log(cart.forEach(applyDiscount));