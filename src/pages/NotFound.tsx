import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';
import { Button } from '../components/ui/Button';

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
      <p className="text-8xl mb-4">🏓</p>
      <h1 className="font-display text-3xl text-navy-dark mb-2">Out of Bounds!</h1>
      <p className="text-gray-500 mb-8">That page doesn't exist — it's in the kitchen, not on the court.</p>
      <Link to="/">
        <Button size="lg"><Home size={18}/> Back to Home</Button>
      </Link>
    </div>
  );
}
