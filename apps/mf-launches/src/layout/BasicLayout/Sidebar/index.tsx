import { ReactComponent as Logo } from '@/assets/svg/plank.svg';
import { ReactComponent as Home } from '@/assets/svg/command.svg';
import { SVGProps } from 'react';
export const Sidebar = () => {
  return (
    <aside className='main-layout--side flex flex-col gap-10 px-8 py-10 bg-white'>
      <Logo />

      <ol>
        <SidebarItem icon={'Home'} label='Home' />
      </ol>
    </aside>
  );
};

export const IconDictionary = {
  Home,
};

export type IconOptions = keyof typeof IconDictionary;

interface Props extends SVGProps<SVGSVGElement> {
  icon: IconOptions;
}
const Icon = ({ icon, ...rest }: Props) => {
  const ChosenIcon = IconDictionary[icon];
  return <ChosenIcon {...rest} />;
};

type SidebarItemProp = {
  label: string;
  icon: 'Home';
};
const SidebarItem = ({ label, icon }: SidebarItemProp) => {
  return (
    <li>
      <button className='flex gap-4 text-graytext hover:text-blue hover:underline hover:underline-offset-4'>
        <Icon icon={icon} />
        <span className='text-base font-semibold'>{label}</span>
      </button>
    </li>
  );
};
