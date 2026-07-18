import React from 'react';
import GameViewport from './components/GameViewport';
import GameStage from './components/GameStage';

function App() {
  return (
    <GameViewport>
      <GameStage />
    </GameViewport>
  );
}

export default App;
