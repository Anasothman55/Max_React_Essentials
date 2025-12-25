

interface gameBoardProp{
  onSelectSquare: (row: number, col: number)=> void;
  //turn: GameBoardTurn[]
  gameBoard: ('X' | 'O' | null)[][]
}

const  GameBoard = ({onSelectSquare, gameBoard}:gameBoardProp) => {



  return (
    <ol id={'game-board'}>
      {gameBoard.map((row, rid)=> <li key={rid}>
        <ol>
          {row.map((column, cid)=> <li key={cid}>
            <button disabled={column !== null} onClick={()=> onSelectSquare(rid, cid)}>{column}</button>
          </li>)}
        </ol>
      </li>)}
    </ol>
  )
}
export default GameBoard
