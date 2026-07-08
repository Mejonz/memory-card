import { useEffect, useState } from 'react'

function Game({clickedPokemons}) {
    const [pokedex, setPokedex] = useState([]);
    const [currentScore, setCurrentScore] = useState(0);
    const [bestScore, setBestScore] = useState(0);
    const [cardOne, setCardOne] = useState(null);
    const [cardTwo, setCardTwo] = useState(null);
    const [cardThree, setcardThree] = useState(null);
    const [cardFour, setCardFour] = useState(null);
    const [cardFive, setCardFive] = useState(null);
    const [cardSix, setCardSix] = useState(null);
    const [cardSeven, setCardSeven] = useState(null);
    const [cardEight, setCardEight] = useState(null);

    function generateRandomPokemon(targetArray) {
        const randomNumber = Math.floor(Math.random() * 152);
        const randomMonster = targetArray[randomNumber];
        return randomMonster;    
    }

    function updateBestScore() {
        if (currentScore > bestScore) {
        setBestScore((prev) => currentScore);
        }
    }

    function checkRepeat(card) {
        if (clickedPokemons.includes(card.name)) {
        alert('game over!');
        clickedPokemons.length = 0;
        console.log(clickedPokemons);
        updateBestScore();
        setCurrentScore(0);
        }
        else {
        clickedPokemons.push(card.name);
        console.log(clickedPokemons);
        setCurrentScore((prev) => currentScore + 1);
        }
    }

    useEffect(() => {
        async function fetchData() {
        try {
            const response = await fetch('https://pokeapi.co/api/v2/pokemon?limit=151&offset=0');
            if (!response.ok) {
            throw new Error(`Error status: ${response.status}`);
            }

            const result = await response.json();
            
            const tempArray = [];
            for (const item of result.results) {
            const details = await fetch(item.url);
            const monster = await details.json();
            tempArray.push({
                name: monster.name,
                // image: monster.sprites.other.dream_world.front_default,
                image: monster.sprites.other.showdown.front_default,
            });
            }

            setPokedex(tempArray);
            setCardOne(generateRandomPokemon(tempArray));
            setCardTwo(generateRandomPokemon(tempArray));
            setcardThree(generateRandomPokemon(tempArray));
            setCardFour(generateRandomPokemon(tempArray));
            setCardFive(generateRandomPokemon(tempArray));
            setCardSix(generateRandomPokemon(tempArray));
            setCardSeven(generateRandomPokemon(tempArray));
            setCardEight(generateRandomPokemon(tempArray));
        } catch (error) {
            console.error(error.message);
        }
        }
        fetchData();
    }, []);

    function PokemonCard({randomPokemon}) {
        if (randomPokemon === null || randomPokemon === undefined) {
            return (
                <p>loading...</p>
            )
        }

        else {
            return (
                <div className='card' onClick={() => handleClick(randomPokemon)}>
                    <p>{randomPokemon.name}</p>
                    <img src={randomPokemon.image} />
                </div>
            )
        }
    }

    function handleClick(targetCard) {
        checkRepeat(targetCard);
        // updateBestScore();
        if (targetCard === cardOne) {
        setCardOne(generateRandomPokemon(pokedex));
        }
        if (targetCard === cardTwo) {
        setCardTwo(generateRandomPokemon(pokedex));
        }
        if (targetCard === cardThree) {
        setcardThree(generateRandomPokemon(pokedex));
        }
        if (targetCard === cardFour) {
        setCardFour(generateRandomPokemon(pokedex));
        }
        if (targetCard === cardFive) {
        setCardFive(generateRandomPokemon(pokedex));
        }
        if (targetCard === cardSix) {
        setCardSix(generateRandomPokemon(pokedex));
        }
        if (targetCard === cardSeven) {
        setCardSeven(generateRandomPokemon(pokedex));
        }
        if (targetCard === cardEight) {
        setCardEight(generateRandomPokemon(pokedex));
        }

        console.log('clicked');
    }



    return (
        <main>
            <div className='scoreboard'>
                <p>Current Score: {currentScore}</p>
                <p>Best Score: {bestScore}</p>
            </div>
            <div className='card-container'>
                <PokemonCard randomPokemon={cardOne}/>
                <PokemonCard randomPokemon={cardTwo}/>
                <PokemonCard randomPokemon={cardThree}/>
                <PokemonCard randomPokemon={cardFour}/>
                <PokemonCard randomPokemon={cardFive}/>
                <PokemonCard randomPokemon={cardSix}/>
                <PokemonCard randomPokemon={cardSeven}/>
                <PokemonCard randomPokemon={cardEight}/> 
            </div>
        </main>
    )
}

export default Game;