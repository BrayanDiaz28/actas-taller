import React from 'react';
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
import Login from './components/Auth/Login';
import ActaList from './components/Actas/ActaList';
import CompromisoList from './components/Compromisos/CompromisoList';
import GestionList from './components/Gestiones/GestionList';
import ProtectedFile from './components/ProtectedFile';

const App: React.FC = () => {
  return (
    <Router>
      <Switch>
        <Route path="/login" component={Login} />
        <Route path="/actas" component={ActaList} />
        <Route path="/compromisos" component={CompromisoList} />
        <Route path="/gestiones" component={GestionList} />
        <Route path="/protected" component={ProtectedFile} />
      </Switch>
    </Router>
  );
};

export default App;