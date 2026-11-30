import Navbar from "./components/Navbar";

import Dashboard from "./pages/Dashboard";
import AppointmentForm from "./pages/AppointmentForm";
import AppointmentList from "./pages/AppointmentList";
import Reports from "./pages/Reports";

import { BrowserRouter, Routes, Route } from "react-router-dom";


function App() {

return(

<BrowserRouter>


<Navbar/>


<Routes>


<Route

path="/dashboard"

element={<Dashboard/>}

/>



<Route

path="/appointments"

element={

<>

<AppointmentForm/>

<AppointmentList/>

</>

}

/>



<Route

path="/reports"

element={<Reports/>}

/>



<Route

path="*"

element={<Dashboard/>}

/>


</Routes>


</BrowserRouter>


);

}


export default App;