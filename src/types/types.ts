import { IconType } from 'react-icons';

export type LinkInfoType = {
  id: number;
  name: string;
  url: string;
  icon: React.ReactNode;
  isDisabled:boolean;
};

// ナビゲーションリンクの配列
export type NavMenuItemType = {
  href: string;
  label: string;
  icon: IconType;
};

export type BadgeStylesType = Record<'red' | 'green' | 'blue' | 'default', string>;
