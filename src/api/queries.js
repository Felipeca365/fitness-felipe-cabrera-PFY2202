import { gql } from '@apollo/client';

// Query GraphQL con el detalle de un entrenamiento (ejercicios, repeticiones y calorías)
export const GET_WORKOUT_DETAILS = gql`
  query GetWorkoutDetails($id: ID!) {
    workoutDetails(id: $id) {
      id
      caloriesBurned
      exercises {
        name
        sets
        reps
      }
    }
  }
`;
