import { Person } from '@/shared/interfaces/types';
import { API_BASE_URL } from './config';


function mapBackendPersonToPerson(backendPerson: BackendPerson): Person {
  return {
    id: String(backendPerson.id),
    name: backendPerson.name,
    phone: backendPerson.phone,
    email: backendPerson.email,
    hireDate: backendPerson.hire_date,
    position: backendPerson.position_name,
    department: backendPerson.department,
    additionalInfo: backendPerson.address,
  };
}

export const personApi = {
  async getAll(term?: string): Promise<Person[]> {
    const url = new URL(API_BASE_URL);
    
    if (term) {
      url.searchParams.set('term', term);
    }

    const response = await fetch(url.toString(), {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch people: ${response.statusText}`);
    }

    const result: BackendResponse = await response.json();
    
    if (!result.success || !Array.isArray(result.data)) {
      throw new Error('Invalid response format from backend');
    }

    return result.data.map(mapBackendPersonToPerson);
  },
};

