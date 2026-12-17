import { useState } from "react";

function Counter() {
  console.log("Counter 그린다");
  const [count, setCount] = useState(0);

  function handleClick() {
    setCount(count + 1);
  }

  return (
    <div>
      <p>누른 횟수: {count}</p>
      <button onClick={handleClick}>+1</button>
    </div>
  );
}

function NameTag() {
  const [name, setName] = useState("손님");

  return (
    <div>
      <p>{name}님 반갑습니다</p>
      <button onClick={() => setName("홍길동")}>홍길동</button>
      <button onClick={() => setName("김철수")}>김철수</button>
    </div>
  );
}

function Notice() {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <button onClick={() => setOpen(!open)}>
        {open ? "공지 닫기" : "공지 열기"}
      </button>
      {open && <p>내일은 5일차 수업이 있습니다</p>}
    </div>
  );
}

function Order() {
  const [menu, setMenu] = useState("아메리카노");
  const [count, setCount] = useState(1);
  const [hot, setHot] = useState(true);

  return (
    <div>
      <p>
        {menu} {count}잔 ({hot ? "따뜻하게" : "차갑게"})
      </p>
      <button onClick={() => setMenu("라떼")}>라떼로</button>
      <button onClick={() => setCount(count + 1)}>한 잔 더</button>
      <button onClick={() => setHot(!hot)}>온도 바꾸기</button>
    </div>
  );
}

const MENU = ["사과", "바나나", "포도"];

function Basket() {
  console.log("Basket 그린다");
  const [basket, setBasket] = useState([]);

  function handleAdd(fruit) {
    if (basket.includes(fruit)) return;
    setBasket([... basket, fruit]);
  }

  function handleRemove(fruit) {
    setBasket(basket.filter((x) => x !== fruit));
  }

  const count = basket.length;

  return (
    <div>
      {MENU.map((f) => (
        <button key={f} onClick={() => handleAdd(f)}>
          {f} 담기
        </button>
      ))}
      <p>바구니에 {count}개</p>
      <ul>
        {basket.map((f) => (
          <li key={f}>
            {f}{" "}
            <button onClick={() => handleRemove(f)}>빼기</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Snapshot () {
  console.log("Snapshot 그린다");
  const [count, setCount] = useState(0);

  function handlePlus3() {
    setCount((prev) => prev + 1);
    setCount((prev) => prev + 1);
    setCount((prev) => prev + 1);
    console.log("handlePlus3 안의 count:", count);
  }

  return (
    <div>
      <p>count: {count}</p>
      <button onClick={handlePlus3}>+3</button>
    </div>
  );
}

const users =  [
  { id: 1, name: "김철수", age: 20 },
  { id: 2, name: "이영희", age: 21 },
  { id: 3, name: "박민수", age: 22 },
];

function Members() {
  const [selected, setSelected] = useState(null);

  function handleSelect(user) {
    setSelected(user);
  }

  return (
    <div>
      <h2>회원 목록</h2>
      <UserList
        users={users}
        selectedId={selected?.id}
        onSelect={handleSelect}
      />
        <h2>회원 상세</h2>
      <UserDetail user={selected} />
    </div>
  );
}

function UserList({ users, selectedId, onSelect }) {

  return (
    <ul>
      {users.map((u) => (
        <li key={u.id} onClick={() => onSelect(u)}>
          {u.name}{u.id === selectedId && " (선택)"}
        </li>
      ))}
    </ul>
  );
}

function UserDetail({ user }) {
  if (!user) return <p>회원을 선택하세요</p>;

  return (
    <p>
      ID : {user.id} / NAME : {user.name} / AGE : {user.age}
    </p>
  );
}

function likeDislike() {
  console.log("Counter 누른다");
  const [count, setCount] = useState(0);

  function mouseClick() {
    setCount(count + 1);
  }

  return (
    <div>
      <p>누른 횟수: {count}</p>
      <button onClick={mouseClick}>좋아요</button>
    </div>
  );
}

function App() {
  console.log("App 그린다");
  return (
    <div>
      <Counter />
      <NameTag />
      <Notice />
      <Order />
      <Basket />
      <Snapshot />
      <Members />
      <likeDislike />
    </div>
  );
}

export default App;