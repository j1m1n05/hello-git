const users = [
{ name: 'KSD', age: 25, active: true },
{ name: 'KJH', age: 30, active: false },
{ name: 'CSH', age: 28, active: true },
{ name: 'HSW', age: 22, active: true }
];

const activeAdultUsers = users
.filter(user => user.active) // 활성 사용자만
.filter(user => user.age >= 25) // 25세 이상만
.map(user => user.name) // 이름만 추출
.sort();

console.log(activeAdultUsers);