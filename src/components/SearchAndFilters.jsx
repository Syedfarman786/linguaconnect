import React, { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Search, Filter, Globe, Loader2 } from 'lucide-react';
import { useLanguages } from '../hooks/useLanguages';

const SearchAndFilters = ({ selectedLanguage, onLanguageChange, searchQuery, onSearchChange }) => {
  const [showAllLanguages, setShowAllLanguages] = useState(false);
  const [activeSpeedFilters, setActiveSpeedFilters] = useState([]);
  
  const { languages, loading: languagesLoading } = useLanguages();

  const handleSpeedFilterToggle = (filterId) => {
    setActiveSpeedFilters(prev => 
      prev.includes(filterId) 
        ? prev.filter(id => id !== filterId)
        : [...prev, filterId]
    );
  };

  const speedFilters = [
    { id: 'slow', label: 'Slow' },
    { id: 'normal', label: 'Normal' },
    { id: 'fast', label: 'Fast' }
  ];

  const displayedLanguages = showAllLanguages ? languages : languages.slice(0, 10);

  return (
    <div className="bg-gradient-to-r from-slate-50 to-teal-50/30 px-6 py-6 border-b border-slate-200/50">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Search Section */}
        <div className="flex items-center space-x-4">
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
            <Input
              type="text"
              placeholder="Search by language, level, username, or topic..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="pl-12 pr-4 py-3 bg-white/70 backdrop-blur-sm border-slate-200 text-slate-800 placeholder-slate-500 focus:border-teal-400 focus:ring-teal-400 rounded-xl text-sm"
            />
          </div>
          <Button className="bg-gradient-to-r from-teal-500 to-emerald-600 hover:from-teal-600 hover:to-emerald-700 text-white px-6 py-3 rounded-xl transition-all duration-300">
            <Search className="w-4 h-4 mr-2" />
            Search
          </Button>
        </div>

        {/* Language Filters */}
        <div className="space-y-4">
          <div className="flex items-center space-x-3">
            <Globe className="w-5 h-5 text-teal-600" />
            <span className="text-slate-700 font-medium">Filter by Language</span>
            {languagesLoading ? (
              <Loader2 className="w-4 h-4 animate-spin text-teal-600" />
            ) : (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowAllLanguages(!showAllLanguages)}
                className="text-teal-600 hover:text-teal-700 hover:bg-teal-50 text-sm"
              >
                {showAllLanguages ? 'Show Less' : 'Show All'}
              </Button>
            )}
          </div>
          
          <div className="flex flex-wrap items-center gap-3">
            {displayedLanguages.map((language) => (
              <Button
                key={language.id}
                variant={selectedLanguage === language.id ? "default" : "outline"}
                size="sm"
                onClick={() => onLanguageChange(language.id)}
                className={`${
                  selectedLanguage === language.id
                    ? 'bg-gradient-to-r from-teal-500 to-emerald-600 text-white border-0 shadow-lg'
                    : 'bg-white/70 backdrop-blur-sm border-slate-200 text-slate-700 hover:bg-teal-50 hover:border-teal-300 hover:text-teal-700'
                } transition-all duration-300 rounded-full px-4 py-2 text-sm font-medium`}
              >
                {language.name}
                <span className={`ml-2 px-2 py-0.5 rounded-full text-xs ${
                  selectedLanguage === language.id 
                    ? 'bg-white/20 text-white' 
                    : 'bg-slate-100 text-slate-600'
                }`}>
                  {language.count}
                </span>
              </Button>
            ))}
          </div>
        </div>

        {/* Speed Filters */}
        <div className="flex items-center space-x-3">
          <Filter className="w-4 h-4 text-slate-600" />
          <span className="text-slate-600 text-sm">Speed:</span>
          <div className="flex space-x-2">
            {speedFilters.map((filter) => (
              <Button
                key={filter.id}
                variant={activeSpeedFilters.includes(filter.id) ? "default" : "outline"}
                size="sm"
                onClick={() => handleSpeedFilterToggle(filter.id)}
                className={`${
                  activeSpeedFilters.includes(filter.id)
                    ? 'bg-slate-800 text-white border-0'
                    : 'bg-white/70 border-slate-200 text-slate-600 hover:bg-slate-50'
                } rounded-lg px-3 py-1.5 text-xs transition-all duration-200`}
              >
                {filter.label}
              </Button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchAndFilters;