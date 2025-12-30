import Layout from "./Layout/Layout";
import { Routes } from "./Routes";
import { useEffect } from "react";


function App() {

    return (
        <div className="App">
            <Layout>
                <Routes />
            </Layout>
        </div>
    );
}

export default App;
