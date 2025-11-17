const students = [
{ name: 'KSD', scores: { math: 85, english: 90, science: 88 } },
{ name: 'KJH', scores: { math: 92, english: 88, science: 95 } },
{ name: 'CSH', scores: { math: 78, english: 85, science: 80 } },
{ name: 'HSW', scores: { math: 95, english: 92, science: 90 } },
{ name: 'LCW', scores: { math: 70, english: 75, science: 72 } }
];
console.log("=== 원본 학생 배열 ===");
console.log(students);

const calcAverage =s=>(s.scores.math+s.scores.science+s.scores.english)/3;
const addAverageScore=s=>{
    return{name:s.name,average:calcAverage(s)};
}

console.log("=== 이름과 평균 점수 배열 ===");
const newStudents=students.map(addAverageScore);
console.log(newStudents);