import { useState } from 'react'
function App() {
  return(
    <form>
      <label>Tytuł filmu:</label><br />
        <input type="text" name="title" /><br />
        <label>Rodzaj:</label><br />
        <select>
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
