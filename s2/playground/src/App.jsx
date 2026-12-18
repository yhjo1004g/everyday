import { useState } from "react";

function NameInput() {
  console.log("NameInput 그린다");
  const [name, setName] = useState("");

  function handleChange(e) {
    setName(e.target.value);
  }

  return (
    <div>
      <input value={name} onChange={handleChange} />
      <p>안녕하세요, {name}님</p>
    </div>
  );
}

function Option() {
  const [popcorn, setPopcorn] = useState(false);
  const [time, setTime] = useState("14:00");

  return (
    <div>
      <label>
        <input
          type="checkbox"
          checked={popcorn}
          onChange={(e) => setPopcorn(e.target.checked)}
        />
        팝콘 추가
      </label>
      <select value={time} onChange={(e) => setTime(e.target.value)}>
        <option>10:00</option>
        <option>14:00</option>
        <option>19:00</option>
      </select>
      <p>
        {time} 상영 예매{popcorn && " (팝콘 추가) "}
      </p>
    </div>
  );
}

function renderCart() {
  const picked = pickedCourses();
  cartTotal.textContent = `${sumCredits(picked)} / ${MAX_CREDIT}자`;
}

function SignupForm() {
  const [form, setForm] = useState({ name: "", email: "" });
  const [sent, setSent] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    setSent(true);
  }

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <input
          placeholder="이름"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
      <input
          placeholder="이메일"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
      <p>
        {form.name} ({form.email})
      </p>
      </div>
      <button type="submit">신청</button>
      {sent && (
        <p>
          신청했습니다: {form.name} ({form.email})
        </p>
      )}
    </form>
  );
}

function IamIronman() {
  const [form, setForm] = useState({ name: "", email: "" });
  const [sent, setSent] = useState(false);
  const [check, checkCheck] = useState(false);
  const [formL, setFormL] = useState([]);
  const [nextId, setNextId] = useState(1);

  function handleHandle(e) {
    e.preventDefault();
    setFormL((prev) => [...prev, {...form, id: nextId}]);
    setNextId((prev) => prev + 1);
    setSent(true);
  }

  

  return (
    <form onSubmit={handleHandle}>
      <div>
        <input
          placeholder="이름"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <input
          placeholder="이메일"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
        <label>
          <input 
            type="checkbox"
            checked={check}
            onChange={(e) => checkCheck (e.target.checked)}
          />
          공개
        </label>
      </div>
      <button type="submit">등록</button>
        {sent && (
          <div>
            <ul>
              {formL.map((f) => <li key={f}>
                {f.name} {f.email} {check ? "(공개)" : "(비공개)"}
              </li>)}
            </ul>
          </div>
        )}
    </form>
  );
}



function App() {
  console.log("App 그린다");
  return (
    <div>
      <NameInput/>
      <Option />
      <SignupForm />
      <IamIronman />
    </div>
  );
}

export default App;