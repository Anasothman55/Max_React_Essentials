import {useState} from "react";

interface PlayersProp{
  name: string,
  symbol: 'X' | 'O'
  isActive: boolean
}



const  Players = ({name, symbol, isActive}: PlayersProp) => {
  const [isEditing, setIsEditing] = useState(false)
  const [playerName, setPlayerName] = useState(name)


  return (
    <li className={isActive ? 'active' : undefined}>
      <span className={'player '}>
        {
          isEditing ? <input
              id={symbol}
              type="text"
              value={playerName}
              readOnly={!isEditing}
              onChange={(e)=> setPlayerName(e.target.value)}
              onKeyDown={(e)=> {if(e.key === 'Enter') setIsEditing(false)}}/>
            : <span className={'player-name'}>{playerName}</span>
        }
        <span className="player-symbol">{symbol}</span>
      </span>

      <button type={"button"} onClick={() => setIsEditing((prev)=> !prev)}>
        {
          isEditing ? 'Save' : 'Edite'
        }
      </button>

    </li>
  )
}
export default Players
