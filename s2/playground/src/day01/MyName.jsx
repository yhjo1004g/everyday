export const myName = "홍길동";
export const myGoal = "React 9일 완주";

function Badge() {
    return <span>[React 1일차] </span>;
}

function MyName() {
    return (
    <div>
      <h2>내 이름은 {myName}입니다</h2>
      <div>
        <Badge />
        <Badge />
      </div>
      <p>이름 글자 수: {myName.length}</p>
      <p>목표: {myGoal}</p>
    </div>
  );
}



export default MyName;