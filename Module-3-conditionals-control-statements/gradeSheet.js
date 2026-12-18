// 90 to 100 -> A Grade
// 70 to 89 -> B Grade
// 50 to 69 - C Grade
//lower than 50 -> Fail ==> F


var studentScore = 95;

if (studentScore >= 90 && studentScore <= 100) {
    console.log("Student has scored an A Grade");
}
else if (studentScore >= 70 && studentScore < 90) {
    console.log("Student has scored a B Grade");
}
else if (studentScore >= 50 && studentScore < 70) {
    console.log("Student has scored a C Grade");
}
else if (studentScore >= 0 && studentScore < 50) {
    console.log("Student has got an F Grade");
}
else {
    console.log("Invalid score");
}
