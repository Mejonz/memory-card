// import { useEffect, useState } from 'react'
import './App.css'
import Game from './Game';

function App() {
  const clickedPokemons = [];
  
  return (
    <>
      <header>
        <h1>Memory Card Game</h1>
        <p>Don't click on the same Pokemon twice! Try and get the highest score!</p>
      </header>
      <Game clickedPokemons={clickedPokemons}/>
    </>
  )
}

export default App
