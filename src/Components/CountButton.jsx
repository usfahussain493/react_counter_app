import { MinusIcon, PlusIcon } from "@radix-ui/react-icons";
export default function CountButtons({ setCount, count }) {
  return (
    <>
      <div className="button-container">
        <button
          className="count-btn"
          onClick={() => {
            setCount((prev) => (prev > 0 ? prev - 1 : 0));
          }}
        >
          <MinusIcon className="count-btn-icon" />
        </button>
        <button
          className="count-btn"
          onClick={() => {
            setCount((prev) => (prev < 100 ? prev + 1 : 100));
          }}
        >
          <PlusIcon className="count-btn-icon" />

          {count === 0}
          {count === 5}
        </button>
      </div>
    </>
  );
}
