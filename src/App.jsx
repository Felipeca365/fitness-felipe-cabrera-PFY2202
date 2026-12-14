import { Link, Route, Routes } from 'react-router-dom';
import NotFound from './components/NotFound';
import WorkoutDetail from './components/WorkoutDetail';
import WorkoutList from './components/WorkoutList';
import { useCompletedWorkouts } from './hooks/useCompletedWorkouts';

export default function App() {
  const { completed, toggle } = useCompletedWorkouts();

  return (
    <div className="app">
      <header className="app-header">
        <h1>FitTrack</h1>
        <nav aria-label="Navegación principal">
          <Link to="/">Entrenamientos</Link>
        </nav>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<WorkoutList completed={completed} onToggle={toggle} />} />
          <Route path="/workouts/:id" element={<WorkoutDetail completed={completed} onToggle={toggle} />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </div>
  );
}
