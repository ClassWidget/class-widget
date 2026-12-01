import { Route, Routes } from 'react-router-dom';
import Landing from './pages/Landing';
import Teacher from './pages/Teacher';
import Display from './pages/Display';
import Pair from './pages/Pair';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/teacher/*" element={<Teacher />} />
      <Route path="/display/*" element={<Display />} />
      <Route path="/pair" element={<Pair />} />
    </Routes>
  );
}
