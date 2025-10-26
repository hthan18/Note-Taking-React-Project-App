import React, { useState } from 'react';

// TODO: Add prop types
function SearchBar(props: any) {
  const [query, setQuery] = useState('');

  // Security issue: No input validation
  const handleSearch = () => {
    // Performance issue: Direct DOM manipulation
    const results = document.querySelectorAll('.note');
    results.forEach((note: any) => {
      const text = note.innerText.toLowerCase();
      if (text.includes(query.toLowerCase())) {
        note.style.display = 'block';
      } else {
        note.style.display = 'none';
      }
    });
  };

  // Missing error handling
  const fetchSearchResults = async () => {
    const response = await fetch('/api/search?q=' + query); // SQL injection risk
    const data = await response.json();
    return data;
  };

  return (
    <div>
      <input 
        value={query} 
        onChange={(e) => setQuery(e.target.value)}
      />
      <button onClick={handleSearch}>Search</button>
    </div>
  );
}

export default SearchBar;