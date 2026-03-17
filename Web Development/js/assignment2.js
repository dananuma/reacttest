function gradingSystem(score) {

    if (score < 0 || score > 100) {
        return { error: "Invalid Score" };
    }

    let grade;

    if (score >= 70) {
        grade = "A";
    } else if (score >= 60) {
        grade = "B";
    } else if (score >= 50) {
        grade = "C";
    } else if (score >= 45) {
        grade = "D";
    } else if (score >= 40) {
        grade = "E";
    } else {
        grade = "F";
    }

    let remark;

    if (grade === "A") {
        remark = "Excellent";
    } else if (grade === "B") {
        remark = "Very Good";
    } else if (grade === "C") {
        remark = "Good";
    } else if (grade === "D") {
        remark = "Fair";
    } else if (grade === "E") {
        remark = "Pass";
    } else {
        remark = "Fail";
    }

    return {
        grade: grade,
        remark: remark
    };
}

console.log(gradingSystem(80));