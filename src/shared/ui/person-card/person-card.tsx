'use client';
import Image from 'next/image';
import { Person } from '../../interfaces/types';
import './person-card.scss';

interface PersonCardProps {
  person: Person;
  onClick?: () => void;
}

export const PersonCard = ({ person, onClick }: PersonCardProps) => {
  return (
    <div 
      className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow card-person cursor-pointer"
      onClick={onClick}
    >
      <h3 className="text-[24px] font-bold text-[#262c40] mb-6">
        {person.name}
      </h3>
      
      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <Image 
            src="/phone.svg" 
            alt="Phone" 
            width={20} 
            height={20} 
            className="shrink-0"
            unoptimized
            style={{ filter: 'brightness(0) saturate(100%) invert(38%) sepia(95%) saturate(1352%) hue-rotate(231deg) brightness(96%) contrast(90%)' }}
          />
          <span className="text-gray-600">{person.phone}</span>
        </div>
        
        <div className="flex items-center gap-3">
          <Image 
            src="/mail.svg" 
            alt="Email" 
            width={20} 
            height={20} 
            className="shrink-0"
            unoptimized
            style={{ filter: 'brightness(0) saturate(100%) invert(38%) sepia(95%) saturate(1352%) hue-rotate(231deg) brightness(96%) contrast(90%)' }}
          />
          <span className=" text-[14px] text-[#8189a3]">{person.email}</span>
        </div>
      </div>
    </div>
  );
};

