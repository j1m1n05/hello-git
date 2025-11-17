const students = [
{ name: "김철수", score: 85 },
{ name: "이영희", score: 92 },
{ name: "박민수", score: 78 }
];
// callback function
function printStudentInfo(student) {
    console.log(`이름: ${student.name}, 점수: ${student.score}`);
}

console.log("=== for...of ===");
for(s of students){
    console.log(`${s.name}의 점수: ${s.score}`);
}

console.log("=== for...of ===");
students.forEach(function(s,idx){
    
    console.log(`${idx+1}번째 학생: ${s.name}(${s.score}점)`);
});

students.forEach((s,i)=>console.log(`${i+1}번째 학생: ${s.name}(${s.score}점)`));

console.log("=== forEach() + 콜백 함수")
students.forEach(printStudentInfo);

