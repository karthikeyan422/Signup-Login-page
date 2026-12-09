import { BrowserRouter, Routes, Route } from 'react-router-dom';
import ReactDom from 'react-dom/client';
import './index.css';
import Login from './Login';
import Signup from './Signup'



const root = ReactDom.createRoot(document.getElementById("root"));

root.render(

    <div>

        <BrowserRouter>
            <Routes>
                <Route path='/Signup' element={<Signup />} ></Route>
                <Route path='/Login' element={<Login />} ></Route>
            </Routes>
        </BrowserRouter>

    </div>



)