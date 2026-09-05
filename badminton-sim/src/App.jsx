import { Routes, Route } from 'react-router-dom'
import Home from './home';
import Play from './play'
import Tournament from './tournament';

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />}></Route>
        <Route path="/play" element={<Play />}></Route>
        <Route path="/tournament/:player" element={<Tournament />}></Route>
      </Routes>
    </>
  )
}

export default App
