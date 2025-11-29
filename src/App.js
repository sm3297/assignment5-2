import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import List from './components/List';
import Detail from './components/Detail';
import Update from './components/Update';
import Create from './components/Create';

function App() {
  return (
  <Router>
    <Routes>
      <Route path="/" element={<List />} />
      <Route path="/list" element={<List />} />
      <Route path="/detail/" element={<Detail />} />
      <Route path="/update" element={<Update />} />
      <Route path="/create" element={<Create />} />
    </Routes>
  </Router>
  );
}

export default App;