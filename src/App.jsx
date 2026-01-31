import React from 'react';
import Search from "./components/Search.jsx";

const App = () => {

    const [searchTern, setSearchTerm] = React.useState('');
    return (
        <main>
            <div className={'pattern'} />

            <div className={'wrapper'}>
                <header>
                    <img src={"./hero.png"} alt="" />
                    <h1>Find <span className={'text-gradient'}>Movies</span> You'll Enjoy
                        Without the Hassle</h1>
                </header>

                <Search searchTerm={searchTern} setSearchTerm={setSearchTerm} />
            </div>

        </main>
    );
};

export default App;
