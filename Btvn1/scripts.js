const student = {
    name: "Nguyen Van A",
    age: 20,
    gender: "male",
    scores: {
        math: 8,
        english: 7,
        science: 9
    }
};
const name = student.name;
const age = student.age;
const scores = student.scores;
const average = (scores.math + scores.english + scores.science) / 3;
student.address = "Ha Noi";
delete student.gender;
const output = `
Tên: ${name}
Tuổi: ${age}
Điểm trung bình: ${average.toFixed(2)}

Thông tin student sau khi cập nhật:
${JSON.stringify(student, null, 2)}
`;
document.getElementById("output").textContent = output;
console.log("Tên:", name);
console.log("Tuổi:", age);
console.log("Điểm trung bình:", average.toFixed(2));