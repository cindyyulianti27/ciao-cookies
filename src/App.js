import React, { Component } from 'react';
import logo from './Label_Ciao.png';
import './App.css';
import Products from './Products'
import { BrowserRouter as Router, Switch, Route, Redirect} from 'react-router-dom';


class App extends Component {
  render() {
    console.log("Host URL"+process.env.PUBLIC_URL);
    return (

      <Router basename={process.env.PUBLIC_URL}>
        <div className="App">

          <header className="App-header">
            <img src={logo} className="App-logo" alt="logo" />
            <h1 className="App-title">Ciao Cookies</h1>
          </header>

          <Switch>

            <Route exact path="/" render={() => (
              <Redirect to="/productlist"/>
            )}/>

            <Route
              exact
              path="/productlist"
              component={Products}
            />

          </Switch>

        </div>
      </Router>
    );
  }
}

export default App;