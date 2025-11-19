'use client';

import { useState, useEffect } from 'react';
import { PersonCard } from '@/shared/ui/person-card';
import { Person } from '@/shared/interfaces/types';
import { SearchInput } from '@/shared/ui/search-input';
import { PersonDetailsModal } from '@/features/person-details-modal';
import { personApi } from '@/shared/api/person-api';
import './people-list.scss';

export const PeopleList = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [people, setPeople] = useState<Person[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedPerson, setSelectedPerson] = useState<Person | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const fetchPeople = async () => {
      setIsLoading(true);
      setError(null);
      
      try {
        const term = searchQuery.trim() || undefined;
        const data = await personApi.getAll(term);
        setPeople(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch people');
        setPeople([]);
      } finally {
        setIsLoading(false);
      }
    };

    // Debounce search query
    const timeoutId = setTimeout(() => {
      fetchPeople();
    }, 300);

    return () => clearTimeout(timeoutId);
  }, [searchQuery]);

  const handleCardClick = (person: Person) => {
    setSelectedPerson(person);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedPerson(null);
  };

  return (
    <div className="people-list">
      <div className="people-list__search">
        <SearchInput
          value={searchQuery}
          onChange={setSearchQuery}
          placeholder=""
        />
      </div>

      {isLoading ? (
        <div className="people-list__loading">
          Загрузка...
        </div>
      ) : error ? (
        <div className="people-list__error">
          Ошибка: {error}
        </div>
      ) : (
        <>
          <div className="
          grid grid-cols-1 
          md:grid-cols-2 
          lg:grid-cols-3 
          xl:grid-cols-4 
          gap-[25px] justify-items-center">
            {people.map((person) => (
              <PersonCard 
                key={person.id} 
                person={person} 
                onClick={() => handleCardClick(person)}
              />
            ))}
          </div>

          {people.length === 0 && (
            <div className="people-list__empty">
              Ничего не найдено
            </div>
          )}
        </>
      )}

      <PersonDetailsModal
        person={selectedPerson}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />
    </div>
  );
};

