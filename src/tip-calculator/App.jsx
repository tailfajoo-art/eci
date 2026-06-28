import { useState } from "react";

const App = () => {
  const [bill, setBill] = useState("");
  const [userLike, setUserLike] = useState(0);
  const [friendLike, setFriendLike] = useState(0);

  let result;
  let tip = bill * ((userLike + friendLike) / 2 / 100);
  if (bill) result = bill + tip;

  const handleReset = () => {
    setBill(0);
    setUserLike(0);
    setFriendLike(0);
  };

  return (
    <div>
      <div>
        <Question question="How much was the bill?">
          <input
            type="text"
            className="border"
            placeholder="0"
            value={bill}
            onChange={(e) => setBill(Number(e.target.value))}
          />
        </Question>

        <Question question="How did you like the service?">
          <SelectInput val={userLike} setVal={setUserLike} />
        </Question>

        <Question question="How did your friend like the service?">
          <SelectInput val={friendLike} setVal={setFriendLike} />
        </Question>
      </div>

      {bill && (
        <div>
          <h1>
            You pay {result} (${result} + ${tip} tip)
          </h1>
          <button
            className="px-4 py-2 bg-gray-200 hover:bg-gray-300 text-lg rounded cursor-pointer"
            onClick={handleReset}
          >
            reset
          </button>
        </div>
      )}
    </div>
  );
};

const Question = ({ question, children }) => {
  return (
    <div className="flex gap-4">
      <p>{question}</p>
      {children}
    </div>
  );
};

const SelectInput = ({ val, setVal }) => {
  return (
    <select
      className="border"
      value={val}
      onChange={(e) => setVal(Number(e.target.value))}
    >
      <option value={0}>Dissatisfied (0%)</option>
      <option value={5}>It was okay (5%)</option>
      <option value={10}>It was good (10%)</option>
      <option value={20}>Absolutely amazing! (20%)</option>
    </select>
  );
};
export default App;
