const menu = [
    { name: "아메리카노", price: 3000 },
    { name: "카페라테", price: 3500 },
    { name: "녹차", price: 3200 },
];

const cards = document.querySelector("#menu");
const picked = document.querySelector("#price");
const qtyEl = document.querySelector("#qty");
const minus = document.querySelector("#minus");
const plus = document.querySelector("#plus");
const size = document.querySelector("#size");
const memo = document.querySelector("#memo");
const memoText = document.querySelector("#memo-text");

cards.innerHTML = menu
    .map((c) => `<div class="card" data-name="${c.name}" 
    data-price="${c.price}원</div>`)
    .join("");

let selectedPrice = 0;
let qty = 1;
let sizeExtra = 0;

function updatePrice() {
    picked.textContent = `합계: ${(selectedPrice + sizeExtra) * qty}원`;
}
updatePrice();

cards.addEventListener("click", (e) => {
    const card = e.target.colsest(".card");
    if (card === null) return;

    document.querySelectorAll(".card").forEach((c) => 
        c.classList.remove("selected"));
    card.classList.add("selected");

    selectedPrice = Number(card.dataset.price);
    console.log(`선택: ${card.dataset.name}`);
    updatePrice();
});

minus.disabled = true;

plus.addEventListener("click", () => {
    qty++;
    qtyEl.textContent = qty;
    minus.disabled = false;
    updatePrice();
});

minus.addEventListener("click", () => {
    qty--;
    qtyEl.textContent = qty;
    if (qty === 1) minus.disabled = true;
    updatePrice();
});

size.addEventListener("change", () => {
    sizeExtra = Number(size.value);
    updatePrice();
});

memo.addEventListener("input", () => {
    memoText.textContent = `요청 저장: ${memo.value}`;
});

memo.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        console.log(`요청 저장: ${memo.value}`);
    }
});