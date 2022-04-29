import React from 'react';
import './App.css';

import Header from './components/Header.js';
import Footer from './components/Footer.js';
import Content from './components/Content.js';

function App() {
    return (
        <div className="App">
            <Header>Hotelrooms.com</Header>
            <Content/>
            <Footer/>
        </div>
    );
}

export default App;