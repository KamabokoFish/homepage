'use client';

import Link from 'next/link';
import { useState } from 'react';
import { FaRegPaperPlane } from 'react-icons/fa';
import { IoIosCloseCircleOutline } from 'react-icons/io';
import { TbHome } from 'react-icons/tb';
import { CgProfile } from 'react-icons/cg';
import { TbApps } from 'react-icons/tb';
import { NavMenuItemType } from 'types/types';

//動的にCSSを切り替えてる部分だけまとめる
const styles = {
  container: {
    base: 'fixed bottom-[6vh] left-0 right-0 mx-auto bg-[rgba(5,69,119)]/30 rounded-3xl shadow-xl backdrop-blur-md border border-white/20 z-50 text-white duration-500 ease-in-out',
    open: 'rounded-3xl w-48 h-52',
    close: 'w-28 h-14',
  },
  nav: {
    base: 'flex justify-center items-center delay-300 duration-300',
    open: 'opacity-100 visible h-3/4 ',
    close: 'opacity-0 invisible',
  },
  navContent: {
    open: 'block',
    close: 'hidden',
  },
  buttonContent: {
    base: 'duration-500',
    open: '-translate-y-6',
    close: 'translate-y-1',
  },

  buttonText: {
    base: 'flex gap-1 justify-center items-center duration-300 ease-in-out',
    menuText: {
      open: 'invisible opacity-0',
      close: 'visible opacity-100',
    },
    closeText: {
      open: 'visible opacity-100',
      close: 'invisible opacity-0',
    },
  },
};

const navMenuItems: NavMenuItemType[] = [
  {
    href: '/',
    label: 'Home',
    icon: TbHome,
  },
  {
    href: '/about',
    label: 'About',
    icon: CgProfile,
  },
  {
    href: '/works',
    label: 'Works',
    icon: TbApps,
  },
];

const NavMenu: React.FC = () => {
  // ナビゲーションの表示状態
  const [isOpen, setIsOpen] = useState<boolean>(false);

  // ナビゲーション展開の表示/非表示を切り替える
  const toggleMenu = (): void => {
    setIsOpen(!isOpen);
  };

  return (
    <div className={`${styles.container.base} ${isOpen ? styles.container.open : styles.container.close}`}>
      {/* ナビゲーションメニュー */}
      <nav className={`${styles.nav.base} ${isOpen ? styles.nav.open : styles.nav.close}`}>
        <div className={`${isOpen ? styles.navContent.open : styles.navContent.close}`}>
          <ul
            onClick={toggleMenu}
            className="flex flex-col justify-center items-start gap-4 w-full text-2xl font-medium pr-1"
          >
            {navMenuItems.map((item, index) => (
              <li key={index}>
                <Link className="flex gap-1 justify-center items-center" href={item.href}>
                  <item.icon />
                  <span>{item.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>
      {/* メインのボタン */}
      <button
        onClick={toggleMenu}
        className="w-full h-14 absolute left-0 bottom-0 flex justify-center items-center text-xl"
      >
        <div className="h-8 overflow-hidden">
          <div
            className={`${styles.buttonContent.base} ${isOpen ? styles.buttonContent.open : styles.buttonContent.close}`}
          >
            <span
              className={`${styles.buttonText.base} ${isOpen ? styles.buttonText.menuText.open : styles.buttonText.menuText.close}`}
            >
              <span>Menu</span>
              <FaRegPaperPlane />
            </span>
            <span
              className={`${styles.buttonText.base} ${isOpen ? styles.buttonText.closeText.open : styles.buttonText.closeText.close}`}
            >
              <span>Close</span>
              <IoIosCloseCircleOutline className="scale-125" />
            </span>
          </div>
        </div>
      </button>
    </div>
  );
};

export default NavMenu;
