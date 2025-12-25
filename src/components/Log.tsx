import type {GameBoardTurn} from "../data.ts";

interface LogProps {
  turns: GameBoardTurn[]
}

const Log = ({turns}: LogProps) => {
  return (
    <ol id={'log'}>
      {
        turns.map((t, index)=> <li key={index}>{t.player} select: [{t.square.row + 1} , {t.square.col+1}]</li>)
      }
    </ol>
  )
}
export default Log
