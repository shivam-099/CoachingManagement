import { Route, Routes } from 'react-router'
import Home from './components/Home'
import Body from './components/Body'

const App = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={  <Home />  } />
        <Route path="/body" element={  <Body />  } />
      </Routes>
    </div>
  )
}

export default App
