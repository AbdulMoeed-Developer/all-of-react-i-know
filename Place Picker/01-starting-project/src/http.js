export async function fetchAvailablePlaces() {
          const response = await fetch('http://localhost:3000/places')
          const resData = await response.json();
          if(!response.ok){
            throw new Error("Failed to fetch places.");
          }
          return resData.places;
}

export async function updateUserPlaces(places){
     const response = await fetch('http://localhost:3000/user-places', {
          method: 'PUT',
          body: JSON.stringify({places}), //the data we want to send to the backend should be in JSON format
          headers: {
            'Content-Type': 'application/json' // this tells the backend that the data attached is in JSON format
          }
     })

     const resData = await response.json();
      if(!response.ok){
            throw new Error(resData.message || 'Failed to update user places.');
      }

      return resData.message; // if you look in app.js, the response returns a object with a message property
}

export async function fetchUserPlaces() {
          const response = await fetch('http://localhost:3000/user-places')
          const resData = await response.json();
          if(!response.ok){
            throw new Error("Failed to fetch user places.");
          }
          return Array.isArray(resData.places)? resData.places : []; // if the user places are not defined, return an empty array
}
