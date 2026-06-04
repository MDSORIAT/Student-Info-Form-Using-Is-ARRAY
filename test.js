
const studentListHEre = [];
function addStudent(){
    let studentName = document.querySelector('.name').value;
    let studentNumber = document.querySelector('.student_num').value;
    let productPrice = Number(studentNumber);
    if (studentName === "" || studentNumber === "") {
        alert("plz enter name and number");
        return;
    };
    studentListHEre.unshift({ name: studentName, number: studentNumber });
    document.querySelector('.name').value = "";
    document.querySelector('.student_num').value = "";

    showstudentlist();
    console.log(studentListHEre);
}
function showstudentlist() {
    const studentInputList = document.querySelector('.student_list');
    studentInputList.innerHTML = "";
    studentListHEre.forEach((element, index ) => {
        studentInputList.innerHTML += `<div class="listHere" style="border: 1px solid #ccc; padding: 10px; margin: 5px 0;">
        <h3>Name:${element.name}</h3>
        <p>Number: ${element.number}</p>
        <button class="remove_name" onClick='RemoveFromList(${index})'> Remove Name</button>
      </div>
`;
});
}
function RemoveFromList(index){
    studentListHEre.splice(index, 1);
    showstudentlist();
    console.log(studentListHEre);
}