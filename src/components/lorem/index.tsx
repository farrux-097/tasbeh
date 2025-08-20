import { memo, useState } from "react";
import { RotateCcw, ChevronUp, ChevronDown } from "lucide-react";

const zikrlar = [
  { name: "Subhanalloh", limit: 33 },
  { name: "Alhamdulillah", limit: 33 },
  { name: "Allohu Akbar", limit: 33 },
];

const Tasbix = () => {
  const [current, setCurrent] = useState(zikrlar[0]);
  const [count, setCount] = useState(0);
  const [total, setTotal] = useState(0);

  const increment = () => {
    if (count < current.limit) {
      setCount((prev) => {
        const newVal = prev + 1;
        setTotal((t) => t + 1);
        return newVal;
      });
    }
  };

  const decrement = () => {
    if (count > 0) setCount((prev) => prev - 1);
  };

  const reset = () => setCount(0);

  return (
    <div className="flex h-screen bg-black justify-center items-center">
      <div className="w-[300px] p-6 rounded-[37%] border border-white shadow-white bg-[#01301C] flex flex-col items-center shadow-lg">
        
        <select
          className="mb-4 p-2 rounded bg-green-700 text-white w-[150px] text-center"
          onChange={(e) =>
            setCurrent(zikrlar.find((z) => z.name === e.target.value)!)
          }
          value={current.name}
        >
          {zikrlar.map((z) => (
            <option key={z.name} value={z.name}>
              {z.name}
            </option>
          ))}
        </select>

        <div className="border-2 w-[80%] border-green-600 shadow-md p-2 rounded mb-4">
          <h2 className="text-center text-white text-xl">
            {count} / {current.limit}
          </h2>
          <p className="text-center text-gray-300 text-sm">
            Umumiy: {total}
          </p>
        </div>

        <div className="w-full bg-gray-700 h-2 rounded mb-4">
          <div
            className="bg-white  h-2 rounded"
            style={{ width: `${(count / current.limit) * 100}%` }}
          />
        </div>

        <div className="flex gap-4 mt-2 items-center">
          <button
            className="shadow-md w-[43px] h-[43px] rounded-full bg-red-700 flex items-center justify-center"
            onClick={decrement}
          >
            <ChevronDown className="w-6 h-6 text-white" />
          </button>
                    <button
            className="shadow-xl w-[120px] h-[120px] rounded-full bg-green-700 flex items-center justify-center"
            onClick={increment}
          >
            <ChevronUp className="w-8 h-8 text-white" />
          </button>
          <button
            className="shadow-md w-[43px] h-[43px] rounded-full bg-yellow-600 flex items-center justify-center"
            onClick={reset}
          >
            <RotateCcw className="w-6 h-6 text-white" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default memo(Tasbix);
