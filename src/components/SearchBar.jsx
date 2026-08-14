import React, { useState } from 'react';
import { Search, X } from 'lucide-react';
import { courseConcepts } from '../data/courseData';

export function SearchBar({ value, onChange, onSelectTopic, placeholder = "Search Topic..." }) {
  const [showSuggestions, setShowSuggestions] = useState(false);

  const filteredConcepts = value.trim()
    ? courseConcepts.filter((c) => c.name.toLowerCase().includes(value.toLowerCase()))
    : courseConcepts;

  const handleSelect = (topicName) => {
    onSelectTopic(topicName);
    setShowSuggestions(false);
  };

  return (
    <div className="search-bar-wrapper">
      <Search className="search-icon-left" size={20} />
      <input
        type="text"
        className="search-bar-input"
        placeholder={placeholder}
        value={value}
        onChange={(e) => {
          onChange(e.target.value);
          setShowSuggestions(true);
        }}
        onFocus={() => setShowSuggestions(true)}
        aria-label="Search topics"
        id="revision-topic-search-input"
      />
      {value && (
        <button
          className="btn btn-icon"
          onClick={() => {
            onChange('');
            setShowSuggestions(false);
          }}
          style={{ position: 'absolute', right: '10px', top: '50%', transform: 'translateY(-50%)', width: '32px', height: '32px' }}
          aria-label="Clear search"
          id="clear-search-btn"
        >
          <X size={16} />
        </button>
      )}

      {showSuggestions && filteredConcepts.length > 0 && (
        <div className="search-suggestions-dropdown">
          {filteredConcepts.map((concept) => (
            <div
              key={concept.id}
              className="search-suggestion-item"
              onClick={() => handleSelect(concept.name)}
            >
              <Search size={16} style={{ color: 'var(--primary)' }} />
              <div>
                <span style={{ fontWeight: 600 }}>{concept.name}</span>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginLeft: '8px' }}>
                  Week {concept.week}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
