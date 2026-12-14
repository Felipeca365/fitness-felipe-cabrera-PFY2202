import { useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import { useQuery } from '@apollo/client';
import { Link, useParams } from 'react-router-dom';
import { fetchWorkoutById } from '../api/workoutsApi';
import { GET_WORKOUT_DETAILS } from '../api/queries';
import { categoryLabel, formatDuration } from '../utils/format';

export default function WorkoutDetail({ completed, onToggle }) {
  const { id } = useParams();
  const [workout, setWorkout] = useState(null);
  const [restError, setRestError] = useState(false);
  const { data, loading, error } = useQuery(GET_WORKOUT_DETAILS, { variables: { id } });

  useEffect(() => {
    let active = true;
    fetchWorkoutById(id)
      .then((result) => {
        if (active) {
          setWorkout(result);
        }
      })
      .catch(() => {
        if (active) {
          setRestError(true);
        }
      });
    return () => {
      active = false;
    };
  }, [id]);

  if (restError) {
    return (
      <section>
        <p role="alert">Entrenamiento no encontrado</p>
        <Link to="/">Volver a la lista</Link>
      </section>
    );
  }

  if (!workout) {
    return <p role="status">Cargando entrenamiento...</p>;
  }

  const isCompleted = completed.includes(workout.id);

  return (
    <section>
      <Link to="/">← Volver a la lista</Link>
      <h2>{workout.title}</h2>
      <p className="card__meta">
        <span className={`badge badge--${workout.category}`}>{categoryLabel(workout.category)}</span>
        <span>{formatDuration(workout.duration)}</span>
      </p>

      {loading && <p role="status">Cargando detalle...</p>}
      {error && <p role="alert">No se pudo cargar el detalle del entrenamiento</p>}
      {data && (
        <div data-testid="workout-details">
          <p>
            Calorías quemadas: <strong>{data.workoutDetails.caloriesBurned} kcal</strong>
          </p>
          <h3>Ejercicios</h3>
          <ul>
            {data.workoutDetails.exercises.map((exercise) => (
              <li key={exercise.name}>
                {exercise.name}: {exercise.sets} series x {exercise.reps} repeticiones
              </li>
            ))}
          </ul>
        </div>
      )}

      <button type="button" onClick={() => onToggle(workout.id)} aria-pressed={isCompleted}>
        {isCompleted ? 'Completado ✓' : 'Marcar completado'}
      </button>
    </section>
  );
}

WorkoutDetail.propTypes = {
  completed: PropTypes.arrayOf(PropTypes.number).isRequired,
  onToggle: PropTypes.func.isRequired
};
