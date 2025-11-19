'use client';

import { useEffect } from 'react';
import Image from 'next/image';
import { Person } from '@/shared/interfaces/types';
import { useBodyScrollLock } from '@/shared/lib/hooks/use-body-scroll-lock';
import './person-details-modal.scss';

interface PersonDetailsModalProps {
  person: Person | null;
  isOpen: boolean;
  onClose: () => void;
}

export const PersonDetailsModal = ({ person, isOpen, onClose }: PersonDetailsModalProps) => {
  useBodyScrollLock(isOpen);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);

      return () => {
        document.removeEventListener('keydown', handleEscape);
      };
    }
  }, [isOpen, onClose]);

  if (!isOpen || !person) return null;

  return (
    <div 
      className="modal-overlay"
      onClick={onClose}
    >
      <div 
        className="modal-content"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-inner">
          <button
            onClick={onClose}
            className="modal-close-button cursor-pointer"
            aria-label="Закрыть"
          >

            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path fillRule="evenodd" clipRule="evenodd" d="M0.585786 0.585786C1.36683 -0.195262 2.63317 -0.195262 3.41421 0.585786L10 7.17157L16.5858 0.585786C17.3668 -0.195262 18.6332 -0.195262 19.4142 0.585786C20.1953 1.36683 20.1953 2.63317 19.4142 3.41421L12.8284 10L19.4142 16.5858C20.1953 17.3668 20.1953 18.6332 19.4142 19.4142C18.6332 20.1953 17.3668 20.1953 16.5858 19.4142L10 12.8284L3.41421 19.4142C2.63317 20.1953 1.36683 20.1953 0.585786 19.4142C-0.195262 18.6332 -0.195262 17.3668 0.585786 16.5858L7.17157 10L0.585786 3.41421C-0.195262 2.63317 -0.195262 1.36683 0.585786 0.585786Z" fill="black" />
            </svg>
          </button>

          <h2 className="modal-title">
            {person.name}
          </h2>

          <div className="modal-info-section">
            <div className="modal-field">
              <p className="modal-field-label">Телефон:</p>
              <div className="modal-field-row">
                <span className="modal-field-value">{person.phone}</span>
              </div>
            </div>

            <div className="modal-field">
              <p className="modal-field-label">Почта:</p>
              <div className="modal-field-row">
                <span className="modal-field-value">{person.email}</span>
              </div>
            </div>

            {person.hireDate && (
              <div className="modal-field">
                <p className="modal-field-label">Дата приема:</p>
                <p className="modal-field-value">{person.hireDate}</p>
              </div>
            )}

            {person.position && (
              <div className="modal-field">
                <p className="modal-field-label">Должность:</p>
                <p className="modal-field-value">{person.position}</p>
              </div>
            )}

            {person.department && (
              <div className="modal-field">
                <p className="modal-field-label">Подразделение:</p>
                <p className="modal-field-value">{person.department}</p>
              </div>
            )}


          </div>
          {person.additionalInfo && (
              <div className="flex flex-col mt-10">
                <p className="modal-field-label mb-3">Дополнительная информация:</p>
                <p className="modal-field-value">{person.additionalInfo}</p>
              </div>
            )}
        </div>
      </div>
    </div>
  );
};

