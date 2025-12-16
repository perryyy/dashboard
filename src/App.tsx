import { Routes, Route } from 'react-router-dom';
import DashboardLayout from './layouts/DashboardLayout';

const App = () => {
  return (
    <Routes>
      <Route path="/*" element={<DashboardLayout />} />
    </Routes>
  );
};

export default App;
