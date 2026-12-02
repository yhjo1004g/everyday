const libTitle = document.querySelector("#lib-title");
libTitle.textContent= "신착 도서"

console.log(libTitle.textContent);

const notice = document.querySelector("#notice");
notice.innerHTML = "<strong>이번 주</strong> 새로 들어온 책";

console.log(notice.textContent);

const books = [
    { title: "자바스크립트 입문", author: "김코딩", isNew: true },
    { title: "HTML과 CSS", author: "박웹", isNew: false },
    { title: "리액트 첫걸음", author: "이리액", isNew: true },
];

const book = document.querySelector("#books");

books.forEach((l) => {
    const door = document.createElement("li");
    door.textContent = `${l.title} - ${l.author}`;
    book.append(door);
});

const bookItems = document.querySelectorAll("#books li");
bookItems.forEach((li, i) => {
    if (books[i].isNew) {
        li.classList.add("selected");
    }
});

const count = document.querySelector("#count");
count.textContent = `총 ${document.querySelectorAll("#books li").length}권`;

bookItems[1].remove();
count.textContent = `총 ${document.querySelectorAll("#books li").length}권`;

const shelf = document.querySelector("#shelf");
shelf.innerHTML = books
    .filter((b) => b.isNew)
    .map((b) => `<div class="card">${b.title}</div>`)
    .join("");

    