import './styles/index.css';
import { Home } from './pages/Home';
import { useState } from 'react';
import Login from './pages/Login';


function App() {
  const [auth, setAuth] = useState(null);
  return (
    <div>
      {auth ? <Home /> : <Login />}
    </div>
  );
}

export default App;
