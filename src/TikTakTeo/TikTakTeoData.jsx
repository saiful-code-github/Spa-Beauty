import ButtonComponents from "./ButtonComponents";

const TikTakTeoData = ({ square, isTurn, winner, handleClick, handleReset, combination }) => {
    const isBoardFull = square.every(cell => cell !== null);
    const canReset = winner || isBoardFull;

    return (
        <div className="max-w-sm mx-auto mt-7 flex justify-center items-center flex-col" style={{ alignItems: "center"}}>
            <h4 className="mb-3 text-center">{winner ? `Winner Team is ${winner}` : `Next Team Turn is ${isTurn ? "X" : "O"}`}</h4>
            <ul className="px-0 grid grid-cols-3 gap-2">
                {Array.from({ length: 9 }).map((_, index) => {
                    const isCombination = combination.includes(index);
                  return <li key={index} style={{ width: "90px", height: "90px", }}>
                        <button onClick={() => handleClick(index)} className={`${isCombination ? "border-green-500 bg-green-800 text-white" : "border-gray-600  bg-transparent text-black"} border-2 text-3xl font-bold`} style={{ width: "90px", height: "90px", fontSize: "38px" }}>{square[index]}</button>
                    </li>
                  })}
            </ul>
            <ButtonComponents
                text="Reset Game"
                type="button"
                onClick={canReset ? handleReset : undefined}
                disabled={!canReset}
                className={`mt-4 w-[140px] h-[40px] flex items-center justify-center rounded
               ${canReset ? "bg-red-700 text-white cursor-pointer" : "bg-gray-300 text-gray-500 cursor-not-allowed"}`}
            />
   
        </div>
    )
}
export default TikTakTeoData;