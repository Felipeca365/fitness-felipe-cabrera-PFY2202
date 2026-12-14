import PropTypes from 'prop-types';
import { formatDuration } from '../utils/format';

// Resume cuántos entrenamientos ha completado el usuario y cuánto tiempo entrenó
export default function ProgressSummary({ workouts, completed }) {
  const done = workouts.filter((workout) => completed.includes(workout.id));
  const totalMinutes = done.reduce((sum, workout) => sum + workout.duration, 0);

  return (
    <section className="summary" aria-label="Resumen de progreso" data-testid="progress-summary">
      <p>
        Completados: <strong>{done.length}</strong> de {workouts.length}
      </p>
      <p>Tiempo entrenado: <strong>{formatDuration(totalMinutes)}</strong></p>
    </section>
  );
}

ProgressSummary.propTypes = {
  workouts: PropTypes.arrayOf(
    PropTypes.shape({ id: PropTypes.number.isRequired, duration: PropTypes.number.isRequired })
  ).isRequired,
  completed: PropTypes.arrayOf(PropTypes.number).isRequired
};
