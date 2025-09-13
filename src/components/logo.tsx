import { Camera } from 'lucide-react';

export function Logo() {
  return (
    <div className="flex items-center space-x-2" aria-label="PixelPro Folio Logo">
      <Camera className="h-6 w-6 text-primary" />
      <span className="font-headline text-xl font-semibold">
        PixelPro Folio
      </span>
    </div>
  );
}
