import { useLocalStorage } from "./useLocalStorage";

const key = "name";

export function Demo() {
  const [value, { setItem, removeItem }] = useLocalStorage(key);

  return (
    <div>
      <p>Значение из localStorage: {value} </p>
      <div>
        <button
          onClick={() => {
            setItem("beautiful");
          }}
        >
          Задать значение
        </button>
        <button onClick={() => removeItem(key)}>Удалить значение</button>
      </div>
    </div>
  );
}
