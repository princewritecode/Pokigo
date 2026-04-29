import React, { useEffect } from 'react';
import { useState } from 'react';
import PokemonCard from './PokemonCard';
const Home = () =>
{

    const [pokeData, setPokeData] = useState([]);

    const fetchData = async () =>
    {
        const data = await fetch('https://pokeapi.co/api/v2/pokemon');
        const readableData = await data.json();
        console.log(readableData.results);
        setPokeData(readableData.results);
    };

    useEffect(() =>
    {
        fetchData();
    }, []);

    if (pokeData.length == 0) { return <h1>loading...</h1>; };
    return (
        <>
            <ul>
                {pokeData.map((pokemon, index) =>
                {
                    return <PokemonCard key={index} details={pokemon} ids={index + 1}></PokemonCard>;
                })}
            </ul >
        </>
    );
};

export default Home;