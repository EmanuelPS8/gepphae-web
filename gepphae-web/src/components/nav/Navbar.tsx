import { twMerge } from 'tailwind-merge';
import { NavLogo } from './NavLogo';
import { NavTitle } from './NavTitle';
import { NavMenu } from './NavMenu';
import { NavButton } from './NavButton';

export function Navbar() {
  return (
    <div className={twMerge('bg-[#2bfbc8] flex gap-5 max-h-14 items-center justify-center')}>
      <div className="flex absolute left-3  ">
        <NavMenu />
      </div>
      <div className="flex justify">
        <NavLogo />
      </div>
      <div className='absolute right-4'>
        <NavButton icon={"bi bi-envelope-at-fill"} text={"Contatos"}/>
      </div>
    </div>
  );
}
