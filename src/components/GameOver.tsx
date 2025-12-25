
function GameOver({winner, handleRematch}: {winner: 'X' | 'O' | null, handleRematch: ()=> void}) {
  return (
    <div id={'game-over'}>
      <h2>Game Over!</h2>
      <p>{winner ? `${winner} won!`  : 'It\'s draw'}</p>
      <p>
        <button onClick={handleRematch}>Rematch</button>
      </p>
    </div>
  );
}

export default GameOver;