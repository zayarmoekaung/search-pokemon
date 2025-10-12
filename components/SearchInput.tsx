'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { useState, useEffect } from 'react';
import styles from '@/src/css/searchInput.module.css';

interface SearchInputProps {
  onSearch: (name: string) => void;
}

export default function SearchInput({ onSearch }: SearchInputProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [searchTerm, setSearchTerm] = useState(searchParams.get('name') || '');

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
      router.push(`/?name=${encodeURIComponent(searchTerm.toLowerCase())}`);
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