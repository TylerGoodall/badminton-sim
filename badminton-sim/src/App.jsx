import { Routes, Route } from 'react-router-dom'
import Home from './home';
import Play from './play'
import Tournament from './tournament';
import Summary from './summary';

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />}></Route>
        <Route path="/play" element={<Play />}></Route>
        <Route path="/tournament" element={<Tournament />}></Route>
        <Route path="/summary" element={<Summary />}></Route>
      </Routes>
    </>
  )
}

export default App
