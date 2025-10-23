import './styles/App.css';
import { BrowserRouter } from 'react-router-dom';
import AppRouter from './components/AppRouter.jsx';
import Header from './components/UI/Header/Header.jsx';
import Footer from './components/UI/Footer/Footer.jsx';
import { TotalPlayersContext } from './context/TotalPlayersContext.js';
import { useState } from 'react';
import SideMenu from './components/UI/SideMenu/SideMenu.jsx';
import { PlayersProvider } from './context/PlayersContext.js';
import PageTitle from './components/PageTitle'

function App() {
  const [totalPlayersAmount, setTotalPlayersAmount] = useState(0);

  return (
    <TotalPlayersContext.Provider value={{ totalPlayersAmount, setTotalPlayersAmount }}>
      <PlayersProvider>
        <BrowserRouter>
          <PageTitle />
          <Header />
          <SideMenu />
          <Footer />
          <AppRouter />
        </BrowserRouter>
      </PlayersProvider>
    </TotalPlayersContext.Provider>
  );
}

export default App;
