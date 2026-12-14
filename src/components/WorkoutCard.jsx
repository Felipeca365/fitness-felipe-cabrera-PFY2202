import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import { categoryLabel, formatDuration } from '../utils/format';

export default function WorkoutCard({ workout, isCompleted, onToggle }) {
  return (
    <li className={`card${isCompleted ? ' card--done' : ''}`} data-testid="workout-card">
      <h3>{workout.title}</h3>
      <p className="card__meta">
        <span className={`badge badge--${workout.category}`}>{categoryLabel(workout.category)}</span>
        <span>{formatDuration(workout.duration)}</span>
      </p>
      <div className="card__actions">
        <Link to={`/workouts/${workout.id}`} aria-label={`Ver detalle de ${workout.title}`}>
          Ver detalle
        </Link>
        <button
          type="button"
          onClick={() => onToggle(workout.id)}
          aria-pressed={isCompleted}
          aria-label={`${isCompleted ? 'Desmarcar' : 'Completar'} ${workout.title}`}
        >
          {isCompleted ? 'Completado ✓' : 'Marcar completado'}
        </button>
      </div>
    </li>
  );
}

WorkoutCard.propTypes = {
  workout: PropTypes.shape({
    id: PropTypes.number.isRequired,
    title: PropTypes.string.isRequired,
    duration: PropTypes.number.isRequired,
    category: PropTypes.string.isRequired
  }).isRequired,
  isCompleted: PropTypes.bool.isRequired,
  onToggle: PropTypes.func.isRequired
};
