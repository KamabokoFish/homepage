import React from 'react';
import LinkCard from './LinkCard';
import { PiGithubLogoBold } from 'react-icons/pi';
import { SiZenn } from 'react-icons/si';
import { TbBrandBluesky } from 'react-icons/tb';
import { LinkInfoType } from 'types/types';

//各アイコン共通のスタイル
const iconStyle = 'w-3/5 h-3/5';

const linkInfoArray: LinkInfoType[] = [
  {
    id: 0,
    name: 'Github',
    url: 'https://github.com/KamabokoFish',
    icon: <PiGithubLogoBold className={iconStyle} />,
    isDisabled: false,
  },
  {
    id: 1,
    name: 'Zenn',
    url: 'https://zenn.dev/fukakusa_kadoma',
    icon: <SiZenn className={iconStyle} />,
    isDisabled: false,
  },
  {
    id: 2,
    name: 'BlueSky',
    url: '',
    icon: <TbBrandBluesky className={iconStyle} />,
    isDisabled: true,
  },
];

const LinkCards: React.FC = () => {
  return (
    <div className="grid grid-cols-3 gap-4 sm:gap-12 ">
      {linkInfoArray.map((link) => {
        return <LinkCard key={link.id} href={link.url} icon={link.icon} isDisabled={link.isDisabled} />;
      })}
    </div>
  );
};

export default LinkCards;
