import { Navbar } from 'perfect-calibrations';

// The sticky nav bar takes no props — it reads the current route via
// next/navigation internally. There's only ever one real composition.
export function Default() {
  return <Navbar />;
}
