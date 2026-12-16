import "./day03/destructure.js";

const cars = [
  { id: 1, color: "red", brand: "람보르기니" },
  { id: 2, color: "gray", brand: "포르쉐" },
  { id: 3, color: "black", brand: "마쉐라티" },
]

const user = { name: "홍길동", age: 20 };

export const Welcome = "님 반갑습니다";

const users = [
  { name: "김철수", age: 20 },
  { name: "이영희", age: 21 },
  { name: "박민", age: 22 },
];

function Badge ({ text }) {
  return (
    <p>[{text}]</p>
  );
}

function Price ({ value }) {
  return (
    <p>{value}원</p>
  );
}

function Profile({ user }) {
  return (
    <p>{user.name} ({user.age}세)</p>
  )
}

function CarInfo({ id, color, brand}) {
  console.log("CarInfo 그린다", id);
  return (
    <div>
      <p>ID: {id}</p>
      <p>색상: {color}</p>
      <p>브랜드: {brand}</p>
    </div>
  )
}

function CarList({ cars }) {
  return (
    <ul>
      {cars.map((car) => (
        <CarCard key={car.id} car={car} />
      ))}
    </ul>
  );
}

function CarCard({ car }) {
  return (
    <li>
      {car.id}. {car.brand} ({car.color})
    </li>
  );
}

function Panel({ title, children }) {
  return (
    <section className="panel">
      <h2>{title}</h2>
      {children}
    </section>
  );
}



function App() {
  console.log("App 그린다");
  return (
    <div>
      <CarInfo id={1} color="red" brand="람보르기니" />
      <CarInfo id={2} color="gray" brand="포르쉐" />
      <Panel title="자동차 목록">
        <CarList cars={cars} />
      </Panel>
      <Badge text={"신규"} />
      <Price value={3000} />
      <Price value={3000 * 2} />
      <Profile user={user} />
      <p>홍길동{Welcome}</p>
      <p>김철수{Welcome}</p>
      
      <ul>
        {users.map((s) => {
          <li key={s.id}>
            NAME: {s.name} ({s.age}세)
          </li>
        })}
      </ul>
      <h3>공지</h3>
      <p>내일은 4일차: useState</p>
    </div>
  );
}

export default App;