import { Camera } from 'lucide-react';

export function Logo() {
  return (
    <div className="flex items-center space-x-2" aria-label="The Momenta Photography Logo">
      <Camera className="h-6 w-6 text-primary" />
      <span className="font-headline text-xl font-semibold">
        The Momenta Photography
      </span>
    </div>
  );
}
