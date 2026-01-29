const Button = ({ index, setIndex }) => {
  return (
    <div>
      <div className="flex justify-center items-center gap-6 p-4">
        <button
          style={{ opacity: index == 1 ? 0.5 : 1 }}
          className="bg-amber-400 text-black text-sm cursor-pointer active:scale-95 px-4 py-2 rounded"
          onClick={() => {
            if (index > 1) {
              setIndex(index - 1);
            }
          }}
        >
          Prev
        </button>
        <h4 className="text-amber-400">{`Page ${index}`}</h4>
        <button
          className="bg-amber-400 text-black text-sm cursor-pointer active:scale-95 px-4 py-2 rounded"
          onClick={() => {
            setIndex(index + 1);
          }}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default Button;
