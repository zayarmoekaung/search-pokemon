'use client';

import { useSearchParams } from 'next/navigation';
import { useState, useEffect } from 'react';
import styles from '@/src/css/searchInput.module.css';

interface SearchInputProps {
  onSearch: (name: string) => void;
}

export default function SearchInput({ onSearch }: SearchInputProps) {
  const searchParams = useSearchParams();
  const paramName = searchParams.get('name') || '';
  const [searchTerm, setSearchTerm] = useState(paramName);

  useEffect(() => {
    const name = searchParams.get('name');
    if (name) {
      setSearchTerm(name);
      onSearch(name);
    }
  }, [searchParams, onSearch]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      const url = `/?name=${encodeURIComponent(searchTerm.toLowerCase())}`;
      window.history.pushState({}, '', url);
      onSearch(searchTerm.toLowerCase());
    }
  };

  return (
    <form onSubmit={handleSearch} className={styles.searchForm}>
      <input
        type="text"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        placeholder="Enter Pokémon name"
      />
      <button type="submit">Search</button>
    </form>
  );
}