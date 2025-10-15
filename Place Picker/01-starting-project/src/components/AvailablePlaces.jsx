import { useEffect, useState } from 'react';
import Places from './Places.jsx';
import ErrorPage from './Error.jsx';
import { fetchAvailablePlaces } from '../http.js';
import { sortPlacesByDistance } from '../loc.js'; // Assuming you have a utility function for sorting places

export default function AvailablePlaces({ onSelectPlace }) {
  const [isFetching, setIsFetching] = useState(false);
  const [availablePlaces, setAvailablePlaces] = useState([]);
  const [error, setError] = useState(null); //in react we need to update UI to ahow error so we need state

  useEffect(()=>{
    async function fetchPlaces() {
        setIsFetching(true);
        try {
          const places = await fetchAvailablePlaces()
          
          navigator.geolocation.getCurrentPosition((position) => {
              const sortedPlaces = sortPlacesByDistance(places, position.coords.latitude , position.coords.longitude);    
              setAvailablePlaces(sortedPlaces);
              setIsFetching(false);
          })
        } catch (error) {
          setError({ message: error.message || 'Something went wrong!' });
          setIsFetching(false);
        }
    }

    fetchPlaces();
  },[]);

  if (error) {
    return <ErrorPage title={"An Error Occurred!"} message={error.message} />;
  } 



  return (
    <Places
      title="Available Places"
      places={availablePlaces}
      isLoading={isFetching}
      loadingText="Fetching available places..."
      fallbackText="No places available."
      onSelectPlace={onSelectPlace}
    />
  );
}
