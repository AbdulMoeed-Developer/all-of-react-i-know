import { useRef, useState, useCallback, useEffect } from 'react';

import Places from './components/Places.jsx';
import Modal from './components/Modal.jsx';
import DeleteConfirmation from './components/DeleteConfirmation.jsx';
import logoImg from './assets/logo.png';
import AvailablePlaces from './components/AvailablePlaces.jsx';
import { updateUserPlaces, fetchUserPlaces } from './http.js';
import ErrorPage from './components/Error.jsx';

function App() {
  const selectedPlace = useRef();
  const [userPlaces, setUserPlaces] = useState([]);
  const [modalIsOpen, setModalIsOpen] = useState(false);
  const [errorUpdatingPlaces, setErrorUpdatingPlaces] = useState();
  const [isFetching, setIsFetching] = useState(false);
  const [error, setError] = useState(null); //in react we need to update UI to ahow error so we need state


useEffect(() => { 
  setIsFetching(true);
  async function loadUserPlaces(){
    try{
      const userPlacesData = await fetchUserPlaces();
      setUserPlaces(userPlacesData);
      if (!userPlacesData){
        throw new Error("Failed to fetch user places.");
      }
    } catch (error) {
      setError({ message: error.message || 'Failed to fetch user places.' });
    } finally {
      setIsFetching(false);
    }
  }
  loadUserPlaces();
},[]);



  function handleStartRemovePlace(place) {
    setModalIsOpen(true);
    selectedPlace.current = place;
  }

  function handleStopRemovePlace() {
    setModalIsOpen(false);
  }

async function handleSelectPlace(selectedPlace) {
  let updatedPlaces;

  setUserPlaces((prevPickedPlaces) => {
    if (!Array.isArray(prevPickedPlaces)) {
      prevPickedPlaces = [];
    }

    if (prevPickedPlaces.some((place) => place.id === selectedPlace.id)) {
      updatedPlaces = prevPickedPlaces;
      return prevPickedPlaces;
    }

    updatedPlaces = [selectedPlace, ...prevPickedPlaces];
    return updatedPlaces;
  });

  try {
    await updateUserPlaces(updatedPlaces);
  } catch (error) {
    setUserPlaces((prevPlaces) => updatedPlaces.filter((p) => p.id !== selectedPlace.id)); // rollback
    setErrorUpdatingPlaces({ message: error.message || 'Failed to update places.' });
  }
}


  const handleRemovePlace = useCallback(async function handleRemovePlace() {
    setUserPlaces((prevPickedPlaces) =>
      prevPickedPlaces.filter((place) => place.id !== selectedPlace.current.id)
    );
    try {
     await updateUserPlaces((prevPlaces) => prevPlaces.filter((place) => place.id !== selectedPlace.current.id))
    } catch (error) {
      setUserPlaces(userPlaces)
      setErrorUpdatingPlaces({ message: error.message || 'Failed to delete places.' });
    }

    setModalIsOpen(false);
  }, [userPlaces]);

function handleError(){
  setErrorUpdatingPlaces(null);
}

  return (
    <>
     <Modal open={errorUpdatingPlaces} onClose={handleError}>
        {errorUpdatingPlaces && <ErrorPage
          title="An Error Occurred!"
          message={errorUpdatingPlaces.message}
          onConfirm={handleError}
        />}
     </Modal>
      <Modal open={modalIsOpen} onClose={handleStopRemovePlace}>
        <DeleteConfirmation
          onCancel={handleStopRemovePlace}
          onConfirm={handleRemovePlace}
        />
      </Modal>

      <header>
        <img src={logoImg} alt="Stylized globe" />
        <h1>PlacePicker</h1>
        <p>
          Create your personal collection of places you would like to visit or
          you have visited.
        </p>
      </header>
      <main>
        {error && <ErrorPage title={"An Error Occurred!"} message={error.message} />}
        {!error && <Places
          title="I'd like to visit ..."
          fallbackText="Select the places you would like to visit below."
          isLoading={isFetching}
          loadingText={"Fetching your places..."}
          places={userPlaces}
          onSelectPlace={handleStartRemovePlace}
        />}

        <AvailablePlaces onSelectPlace={handleSelectPlace} />
      </main>
    </>
  );
}

export default App;
