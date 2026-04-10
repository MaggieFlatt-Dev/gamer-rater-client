export const getAllGames = () => {
  fetch('http://localhost8000/allGames').then((res) => {res.JSON})
 }