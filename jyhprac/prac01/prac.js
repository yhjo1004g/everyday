console.log(Boolean(0));
console.log(Boolean(""));
console.log(Boolean(null));
console.log(Boolean(underfined));
console.log(Boolean(NaN));
console.log(Boolean("0"));
console.log(Boolean([]));

const codeInput = document.querySelector("#code-input");
const lookupMsg = document.querySelector("#lookup-msg");

codeInput.addEventListener("input", (e) => {
    const code = e.target.value.trim();
    console.log(`code: "${code}" →`, Boolean(code));
    if (code) {
        lookupMsg.textContent = `${code} 과목을 찾습니다`;
    } else {
        lookupMsg.textContent = "과목 코드를 입력하세요";
    }
});

const courses = [
    { code: "CS101", title: "웹 프로그래밍 기초",
        credit: 3, capacity: 30, enrolled: 28 },
    { code: "DB201", title: "데이터베이스",
        credit: 3, capacity: 25, enrolled: 10 },
    { code: "CS102", title: "자바 입문",
        credit: 3, capacity: 30, enrolled: 30 },
    { code: "CS103", title: "글쓰기",
        credit: 2, capacity: 40, enrolled: 12 },
];

const state = { cart: [] };
console.log("과목 수:", courses.length);
console.log("담은 수:", state.cart.length);

const courseBody = document.querySelector("#course-body");

function renderCourses() {
    courseBody.innerHTML = courses
        .map((c) => {
            return `<tr>
                <td>${c.code}</td>
                <td>${c.title}</td>
                <td>${c.credit}</td>
                <td>${c.enrolled}/${c.capacity}</td>
                <td><button data-code="${c.code}">담기</button></td>
            </tr>`;
        })
        .join("");
}

renderCourses();