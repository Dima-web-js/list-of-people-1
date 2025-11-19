import Image from 'next/image';
import './search-input.scss';

interface SearchInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export const SearchInput = ({ 
  value, 
  onChange, 
  placeholder = '' 
}: SearchInputProps) => {
  return (
    <div className="search-input">
      <div className="search-input__icon-wrapper">
        <Image 
          src="/search.svg" 
          alt="Search" 
          width={24} 
          height={24} 
          className="search-input__icon"
          unoptimized
        />
      </div>
      
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="search-input__input"
      />
    </div>
  );
};

