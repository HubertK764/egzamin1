import { useState } from 'react'

function App() {

  const [title, setTitle] = useState('')
  const [genre, setGenre] = useState('0')

  const handleSubmit = (e) => {
    e.preventDefault()

    console.log(`tytul: ${title}; rodzaj: ${genre}`)
  }

  return(
    <form onSubmit={handleSubmit}>
      <label>Tytuł filmu:</label><br />
      <input
        type="text"
        name="title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      /><br />

      <label>Rodzaj:</label><br />
      <select
        value={genre}
        onChange={(e) => setGenre(e.target.value)}
      >
        <option value="0">pusty</option>
        <option value="1">Komedia</option>
        <option value="2">Obyczajowy</option>
        <option value="3">Sensacyjny</option>
        <option value="4">Horror</option>
      </select>

      <br />
      <button type="submit">Dodaj</button>

    </form>
  );

}

export default App