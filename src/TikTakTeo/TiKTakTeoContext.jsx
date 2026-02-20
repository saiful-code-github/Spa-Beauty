import { createContext, useState } from "react";

export const TTTContext = createContext();
const TikTakTeoContext = ({children}) => {
    const [square, setSquare] = useState(Array(9).fill(null));
    const [isTurn, setIsTurn] = useState(true);
    const [winner, setWinner] = useState(null);
    const [combination, setCombination] = useState([]);
    const winnerCombination = (square) => {
        let winnerCombo = [
            [0,1,2],[3,4,5],[6,7,8],
            [0,3,6],[1,4,7],[2,5,8],
            [0,4,8],[2,4,6]
        ]
        for (let i = 0; i < winnerCombo.length; i++) {
           const [a, b,c] = winnerCombo[i];
           if(square[a] && square[a] === square[b] && square[b] === square[c]){
            setCombination([a, b, c]);
            return square[a]
           }
        }
        return null;
    }
    const handleClick = (index) => {
        if(square[index] || winner) return;
        const newSquare = [...square]
        newSquare[index] = isTurn ? "X" : 'O'
        setSquare(newSquare);
        setIsTurn(!isTurn)

        // winner result 
        const result = winnerCombination(newSquare);
        if(result){
            setWinner(result)
        }else{
            setWinner(null);
        }
    }
    const handleReset = () => {
        setSquare(Array(9).fill(null));
        setIsTurn(true);
        setWinner(null);
        setCombination([]);
    }
    return (
        <TTTContext.Provider value={{square, isTurn, winner, handleClick, handleReset, combination}} >
                {children}
        </TTTContext.Provider>
    )
}
export default TikTakTeoContext;