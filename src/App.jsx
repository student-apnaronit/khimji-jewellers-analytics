import { Navigate, Route, Routes } from 'react-router-dom';
import AppLayout from './components/layout/AppLayout.jsx';
import Heatmap from './pages/Heatmap.jsx';
import Placeholder from './pages/Placeholder.jsx';


export default function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<Navigate to="/heatmap" replace />} />
        <Route path="today" element={<Placeholder />} />
        <Route path="alerts" element={<Placeholder />} />
        <Route path="heatmap" element={<Heatmap />} />
        <Route path="reports" element={<Placeholder />} />
        <Route path="customers" element={<Placeholder />} />
        <Route path="settings" element={<Placeholder />} />
      </Route>
      <Route path="sign-in" element={<Placeholder />} />
      <Route path="*" element={<Navigate to="/heatmap" replace />} />
    </Routes>
  );
}
