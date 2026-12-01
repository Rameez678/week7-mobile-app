import { Redirect } from 'expo-router';
import { useAuth } from '../context/AuthContext';

// Entry point: send the user to the right place depending on login state.
export default function Index() {
  const { user } = useAuth();
  return <Redirect href={user ? '/home' : '/login'} />;
}
