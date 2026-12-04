// ===== 도전 1: 메뉴 렌더링 =====
const menu = [
  { name: "아메리카노", price: 3000 },
  { name: "카페라테", price: 3500 },
  { name: "녹차", price: 3200 },
];

const menuEl = document.querySelector("#menu");
menuEl.innerHTML = menu
  .map((m) => `<div class="card" data-name="${m.name}" data-price="${m.price}">${m.name} ${m.price}원</div>`)
  .join("");

// ===== 도전 2: 합계 계산 =====
let selectedPrice = 0;
let qty = 1;
let sizeExtra = 0;

const priceEl = document.querySelector("#price");
const qtyEl = document.querySelector("#qty");
const minusBtn = document.querySelector("#minus");
const plusBtn = document.querySelector("#plus");
const resultEl = document.querySelector("#result");

function updatePrice() {
  priceEl.textContent = `합계: ${(selectedPrice + sizeExtra) * qty}원`;
}
updatePrice();

// ===== 도전 3: 클릭 위임으로 카드 선택 =====
menuEl.addEventListener("click", (e) => {
  const card = e.target.closest(".card");
  if (!card) return;
  menuEl.querySelectorAll(".card").forEach(c => c.classList.remove("selected"));
  card.classList.add("selected");
  selectedPrice = Number(card.dataset.price);
  resultEl.textContent = `선택: ${card.dataset.name}`;
  updatePrice();
});

// ===== 도전 4: 수량 +/- (1 이하로는 못 내려가게) =====
minusBtn.disabled = true;

plusBtn.addEventListener("click", () => {
  qty++;
  qtyEl.textContent = qty;
  minusBtn.disabled = false;
  updatePrice();
});

minusBtn.addEventListener("click", () => {
  if (qty <= 1) return;
  qty--;
  qtyEl.textContent = qty;
  minusBtn.disabled = qty === 1;
  updatePrice();
});

// ===== 도전 5: 사이즈 변경 =====
document.querySelector("#size").addEventListener("change", (e) => {
  sizeExtra = Number(e.target.value);
  updatePrice();
});

// ===== 도전 6: 입력할 때마다 요청 표시 =====
const memoEl = document.querySelector("#memo");
memoEl.addEventListener("input", () => {
  document.querySelector("#memo-text").textContent = `요청: ${memoEl.value}`;
});

// ===== 도전 7: Enter로 저장 =====
memoEl.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    document.querySelector("#memo-saved").textContent = `요청 저장: ${memoEl.value}`;
  }
});