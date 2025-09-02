import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import AddSchool from "./pages/AddSchool";
import ShowSchools from "./pages/ShowSchools";
import UpdateSchool from "./pages/UpdateSchool";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<AddSchool />} /> 
        <Route path="/schools" element={<ShowSchools />} /> 
        <Route path="/schools/update/:id" element={<UpdateSchool />} />
        <Route path="/update/:id" element={<UpdateSchool />} />
        <Route path="/" element={<ShowSchools />} />
        <Route path="/schools/add" element={<AddSchool />} />
        <Route path="/add" element={<AddSchool />} />  {/* shortcut */}
        <Route path="/schools/update/:id" element={<UpdateSchool />} />
        <Route path="/update/:id" element={<UpdateSchool />} /> {/* shortcut */}


      </Routes>
    </Router>
  );
}

export default App;
