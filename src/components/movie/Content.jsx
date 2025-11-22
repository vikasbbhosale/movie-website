import React, { useState, useEffect, useContext } from 'react';

import Account from './Account';
import './content.css';
import { SearchAPIContext } from '../../context/SearchAPI';



const url = 'https://imdb-top-100-movies.p.rapidapi.com/';
const options = {
	method: 'GET',
	headers: {
		'x-rapidapi-key': '46594217d9msh8bf4982ff2111c8p1e0515jsn7ff77c4cd1b6',
		'x-rapidapi-host': 'imdb-top-100-movies.p.rapidapi.com'
	}
};









const Content = () => {
  const { keyWord } = useContext(SearchAPIContext);
  const [result, setResult] = useState([]);
 

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(url, options);
        const data = await response.json();
        console.log(data);
        if ( Array.isArray(data)) {
         setResult(data); 
         console.log(data);
       
        } else {
          console.error('No results found or data is not an array', data);
        }
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };

    fetchData();
  }, []);

  useEffect(() => {
    if (keyWord) {
      const searchMovie = () => {
        const filteredMovies = result.filter((movie) =>
          movie.title.toLowerCase().includes(keyWord.toLowerCase())
        );
        setResult(filteredMovies);
      };
      searchMovie();
    }
  }, [keyWord, result]);

  function findCrimeMovies() {
    const crimeMovies = result.filter((value) => Array.isArray(value.genre) && value.genre.includes('Crime'));
    setResult(crimeMovies);
  }

  function findActionMovies() {
    const actionMovies = result.filter((value) => Array.isArray(value.genre) && value.genre.includes('Action'));
    setResult(actionMovies);
  }

  function findDramaMovies() {
    const dramaMovies = result.filter((value) => Array.isArray(value.genre) && value.genre.includes('Drama'));
    setResult(dramaMovies);
  }

  function findAdventureMovies() {
    const AdventureMovies = result.filter((value) => Array.isArray(value.genre) && value.genre.includes('Adventure'));
    setResult(AdventureMovies);
  }

 

  function findAllMovies() {
    const fetchData = async () => {
      try {
        const response = await fetch(url, options);
        const data = await response.json();
        if (Array.isArray(data)) {
          setResult(data);
        }
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };
    fetchData();
  }


  






  return (
    <>

      <div className='btn-group'>
        <button className='btn' onClick={findAllMovies}>ALL</button>
        <button className='btn' onClick={findActionMovies}>Action</button>
        <button className='btn' onClick={findCrimeMovies}>Crime</button>
        <button className='btn' onClick={findDramaMovies}>Drama</button>
        <button className='btn' onClick={findAdventureMovies}>Adventure</button>
      </div>

      <div className='body-container'>
        <div className='template'>
          {
            result.map((value) => (
              <Account key={value.rank} rank={value.rank} title={value.title} released={value.year} image={value.image} type={value.type} rating={value.rating} category={value.genre} />
            ))
          }
        </div>
      </div>
    </>
  );
};

export default Content;