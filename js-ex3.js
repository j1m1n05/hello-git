const students=[
    {name:"김철수",score:[85,90,88]},
    {name:"이영희",score:[95,93,97]},
    {name:"박민수",score:[70,80,75]},
    
]

function calcAverage(student){
    let sum=0;
    for(const score of student.score){
        sum+=score;
    }
    return sum/student.score.length;
}
function printResult(student){
    const avg=calcAverage(student);
    console.log(`${student.name}의 평균 점수: ${avg.toFixed(2)}`);
}

students.forEach(printResult);