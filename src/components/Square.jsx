const Square = ({ index, updateBoard, children, isSelected }) => {
  const className = `${isSelected ? "bg-yellow-200" : "bg-blue-900"}`;
  const handleClick = () => {
    updateBoard(index);
  };

  return (
    <div
      onClick={handleClick}
      className={` ${className} flex items-center justify-center w-[100px] h-[100px] border-2 border-amber-50 rounded-sm  cursor-pointer text-4xl`}
    >
      {children}
    </div>
  );
};
export default Square;
