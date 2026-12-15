import Rules from "./day02/Rules.jsx";
import Cond from "./day02/Cond.jsx";
import Lists from "./day02/Lists.jsx";

function FruitList() {
  const fruits = ["사과", "바나나", "포도", "수박"];
  return (
    <ol>
      {fruits.map((f) => <li key={f}>{f}</li>)}
    </ol>
  );
}

const carList = [
  { id: 1, color: "red", brand: "람보르기니" },
  { id: 2, color: "gray", brand: "포르쉐" },
  { id: 3, color: "black", brand: "마쉐라티" },
];

function CarList() {
  return (
    <table>
      <tbody>
        {carList.map((car) => (
          <tr key={car.id}>
            <td>{car.id}</td>
            <td>{car.color}</td>
            <td>{car.brand}</td>
        </tr>
        ))}
      </tbody>
    </table>
  );
}

function Stock() {
  const stock = 0;
  const isNew = true;

  return (
    <p>
      {isNew && <b>[NEW] </b>}
      {stock > 0 ? `재고 ${stock}개` : "품절"}
    </p>
  );
}

function HighScores() {
  const scores = [95, 72, 88, 60];

  return (
    <ul>
      {scores
        .filter((s) => s >= 80)
        .map((s) => (
          <li key={s}>{s}점</li>
        ))}
    </ul>
  );
}

function App() {
  console.log("App 그린다");
  return (
    <div>
      <Rules />
      <Cond />
      <Lists />
      <FruitList />
      <CarList />
      <HighScores />
    </div>
  );
}

export default App;