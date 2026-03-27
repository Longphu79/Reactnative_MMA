import Login from './screens/Login';
import Main from './screens/Main';
import { useState } from 'react';

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  if (!isLoggedIn) {
    return <Login setIsLoggedIn={setIsLoggedIn} />;
  }

  return <Main setIsLoggedIn={setIsLoggedIn} />;
}

