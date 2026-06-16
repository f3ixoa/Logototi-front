import Dashbord from "./pages/Dashbord"
import { Routes, Route } from "react-router-dom";
import './App.css'
import Patients from "./pages/Patients"



function App() {
    return(
        <div>
            <div className="content">
                <Routes>
                    <Route path="/" element={<Dashbord />} />
                    <Route path="/patients" element={<Patients />} />
                    <Route path="/logopeds" element={<Patients />} />
                    <Route path="/employees" element={<Patients />} />
                    <Route path="/knowledgebase" element={<Patients />} />
                    <Route path="/settings" element={<Patients />} />
                    <Route path="/tarifs" element={<Patients />} />
                    <Route path="/support" element={<Patients />} />
                </Routes> 
            </div>
        </div>
        
        
    )

    
}

export default App
