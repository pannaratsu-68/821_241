//Pannarat 6821652422 no.25
/*
&& เเละ
|| หรือ
! not ไม่
*/

let number1 = 5
let number2 = 8
//true || F = true
let condition = !(number1 >= 3 || number2 >=10)
console.log('result of condition is :', condition)

/*
loop
while
for
*/

let counter = 0
while(counter < 0){
    console.log('Hi')
    counter++
}

for(let counter = 0; counter < 10; counter++){
    console.log('xxx')

}
/*
array
*/

let age1 = 30
let age2 = 40

let ages = [10, 20, 30]
console.log('ages', ages[0])

ages = [100]
console.log('ages', ages[0])

ages.push(40)
console.log(ages)

ages.pop(20)
console.log(ages)

let name_list = ['AAA', 'BBB', 'CCC']
name_list.push('DDD')
console.log(name_list)

for(let index = 0; index < name_list.length; index++){
    console.log('name list', name_list[index])
}

/*
object
*/
let student = {
    age: 30,
    name: 'AA',
    grade: 'F'
},{
    age: 50,
    name: 'BB',
    grade:'A'
}]

for(let index = 0; index < student.length; index++){
    console.log('student', student[index].age)
    console.log('student', student[index].name)
    console.log('student', student[index].grade)
}

// let score = 50
let grade = ''

function calculation_grade(score){
if(score >= 80){
    grade = 'A'
} else if(score >= 70){
    grade = 'B'
} else if(score >= 60){
    grade = 'C'
} else if(score >= 50){
    grade = 'D'
}else {
    grade = 'F'
    }
    return grade
}
//เรียกใช้func
let grade1 = calculation_grade(80)
console.log(grade1)

let score = [10, 20, 30]
for (let index = 0; index < score.length; index++){
    console.log('score', score[index])
}
//s= parameter ที่ประกาศขึ้นมาให้รับค่า
score.forEach((s) => {
    console.log('score', s)
})
score = score.map((s) => {
    return s * 2
})
score.forEach((s) => {
    console.log('score', s)
})