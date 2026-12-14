import { useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import { fetchWorkouts } from '../api/workoutsApi';
import CategoryFilter from './CategoryFilter';
import ProgressSummary from './ProgressSummary';
import WorkoutCard from './WorkoutCard';

export default function WorkoutList({ completed, onToggle }) {
  const [workouts, setWorkouts] = useState([]);
  const [status, setStatus] = useState('loading');
  const [category, setCategory] = useState('todas');

  useEffect(() => {
    let active = true;
    fetchWorkouts()
      .then((data) => {
        if (active) {
          setWorkouts(data);
          setStatus('success');
        }
      })
      .catch(() => {
        if (active) {
          setStatus('error');
        }
      });
    // Evita actualizar el estado si el componente ya se desmontó
    return () => {
      active = false;
    };
  }, []);

  if (status === 'loading') {
    return <p role="status">Cargando entrenamientos...</p>;
  }

  if (status === 'error') {
    return <p role="alert">Error al obtener los entrenamientos</p>;
  }

  const visible = category === 'todas' ? workouts : workouts.filter((item) => item.category === category);

  return (
    <section>
      <h2>Entrenamientos disponibles</h2>
      <ProgressSummary workouts={workouts} completed={completed} />
      <CategoryFilter value={category} onChange={setCategory} />
      {visible.length === 0 ? (
        <p>No hay entrenamientos en esta categoría.</p>
      ) : (
        <ul className="grid">
          {visible.map((workout) => (
            <WorkoutCard
              key={workout.id}
              workout={workout}
              isCompleted={completed.includes(workout.id)}
              onToggle={onToggle}
            />
          ))}
        </ul>
      )}
    </section>
  );
}

WorkoutList.propTypes = {
  completed: PropTypes.arrayOf(PropTypes.number).isRequired,
  onToggle: PropTypes.func.isRequired
};
