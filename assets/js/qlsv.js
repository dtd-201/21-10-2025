const form = document.getElementById("student-form");
const addsubjects = form.querySelector(".add-subject");
const addSubjectBtn = document.querySelector(".add-subject");
const subjectGroup = document.getElementById("subject-group");
addsubjects.addEventListener("click", function (e) {
    e.preventDefault();
    const newsubject = prompt("Nhập tên môn bạn muốn thêm: ");
    const label = document.createElement("label");
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox"
    checkbox.name = "subject";
    checkbox.value = newsubject;
    label.appendChild(checkbox);
    label.append(" " + newsubject);
    subjectGroup.insertBefore(label, addSubjectBtn);
})

const addclass = form.querySelector(".add-class");
const selectClass = document.getElementById("class");
addclass.addEventListener("click", function (e) {
    e.preventDefault();
    const newClass = prompt("Nhập tên lớp bạn muốn thêm: ");
    const option = document.createElement("option");
    option.value = newClass;
    option.textContent = newClass;
    selectClass.appendChild(option);
    alert("Đã thêm lớp thành công!");
})
// Hàm để định dang lại ngày tháng năm
function formatDate(dob) {
    const [year, month, day] = dob.split("-");
    return `${day}/${month}/${year}`;
}

const addsv = form.querySelector(".main");
let editingRow = null; // tạo 1 biến để lưu dòng đang sửa 
addsv.addEventListener("click", function (e) {
    e.preventDefault();
    const namesv = document.getElementById("name").value;
    const namsinh = document.getElementById("dob").value;
    const classsv = document.getElementById("class").value;
    const gender = document.querySelector("input[name = gender]:checked").value;
    const subject = Array.from(document.querySelectorAll('input[name="subject"]:checked'))
        .map(item => item.value)
        .join(", ");

    const tbody = document.querySelector("table tbody");
    const newrow = document.createElement("tr");
    newrow.innerHTML = `<td>${namesv}</td>
                    <td>${classsv}</td>
                    <td>${formatDate(namsinh)}</td>
                    <td>${gender}</td>
                    <td>${subject}</td>
                    <td>
                        <button class="btn small edit">Sửa</button>
                        <button class="btn small danger delete">Xóa</button>
                    </td>`;

    document.querySelector("table tbody").appendChild(newrow);
    alert("Đã thêm sinh viên thành công");
    form.reset();
})

// const fix = document.querySelector(".small");
// fix.addEventListener("click", function(){

// })

document.querySelector("table tbody").addEventListener("click", function (e) {
    if (e.target.classList.contains("danger")) {
        if (confirm("Bạn có chắc muốn xóa sinh viên này?")) {
            e.target.closest("tr").remove();
        }
    }

    if(e.target.classList.contains("edit")){
        
    }
})

