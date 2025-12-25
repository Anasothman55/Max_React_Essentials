import {Players} from "./content";
import {GameBoard, GameOver, Log} from "./components";
import {useState} from "react";
import {type GameBoardTurn, InitialGameBoard, WINNING_COMBINATIONS} from "./data.ts";


function updatePlayer(gameBoardTurn: GameBoardTurn[]){
  let player: 'X' | 'O' = 'X'

  if (gameBoardTurn.length > 0 && gameBoardTurn[0].player === 'X')  player = 'O'
  return player
}


function App() {
  const [gameBoardTurn, setGameBoardTurn] = useState<GameBoardTurn[]>([])
  //const [activePlayer, setActivePlayer] = useState<'X' | 'O'>('X')
  const  activePlayer = updatePlayer(gameBoardTurn)

  let gameBoard = structuredClone(InitialGameBoard)

  for (const t of gameBoardTurn) {
    const {square, player} = t
    const {row, col} = square

    gameBoard[row][col] = player
  }

  let winner = null

  for (const comb of WINNING_COMBINATIONS) {
    const firstSquare = gameBoard[comb[0].row][comb[0].column]
    const secondSquare  = gameBoard[comb[1].row][comb[1].column]
    const thirdSquare  = gameBoard[comb[2].row][comb[2].column]

    if (firstSquare && firstSquare === secondSquare && firstSquare === thirdSquare) {
      winner = firstSquare
    }

  }

  let hasDraw = gameBoardTurn.length === 9 && !winner

  function handleSquareClick(row: number,col: number) {
    //setActivePlayer(prev => prev === 'X' ? 'O' : 'X')


    setGameBoardTurn(prev=>{
      let player = updatePlayer(prev)

      return [
        {square: {row:row, col: col}, player: player},
        ...prev
      ]
    })
  }

  function handleRematch() {
    setGameBoardTurn([])
  }

  return (
    <>
      <main id={'game-container'}>
        <div>
          <ol id={'players'} className={'highlight-player'}>
            <Players key={1} name={'Player 1'} symbol={'X'} isActive={activePlayer === 'X'}/>
            <Players key={2} name={'Player 2'} symbol={'O'} isActive={activePlayer === 'O'}/>
          </ol>
          {
            (winner || hasDraw) && <GameOver winner={winner} handleRematch={handleRematch}/>
          }
          <GameBoard onSelectSquare={handleSquareClick} gameBoard={gameBoard}/>
        </div>

      </main>
      <Log turns={gameBoardTurn}/>
    </>
  )
}

export default App
