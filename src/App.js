import React, { useState } from 'react';
import './App.css';
import Header from './components/Header';
import SearchAndFilters from './components/SearchAndFilters';
import UserCard from './components/UserCard';
import { useRooms } from './hooks/useRooms';
import { useToast } from './hooks/use-toast';
import { Toaster } from './components/ui/toaster';
import { MessageCircle, Loader2, AlertCircle } from 'lucide-react';

function App() {
  const [selectedLanguage, setSelectedLanguage] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const { toast } = useToast();

  // Build filters for API
  const filters = {
    language: selectedLanguage !== 'all' ? selectedLanguage : undefined,
    search: searchQuery.trim() || undefined,
    limit: 50
  };

  const { rooms, loading, error, total, joinRoom, refetch } = useRooms(filters);

  const handleJoinChat = async (group) => {
    const username = `User_${Math.random().toString(36).substr(2, 9)}`;
    
    toast({
      title: "🎉 Joining Room!",
      description: `Connecting you to ${group.host_username}'s ${group.languages.join(' ↔ ')} practice room...`,
    });
    
    try {
      const result = await joinRoom(group.id, username);
      
      if (result.success) {
        toast({
          title: "✨ Welcome to the room!",
          description: `You're now chatting with ${group.host_username} and others. Happy learning!`,
        });
      } else {
        toast({
          title: "❌ Failed to join",
          description: result.error || "Could not join the room. Please try again.",
          variant: "destructive"
        });
      }
    } catch (err) {
      toast({
        title: "❌ Connection Error",
        description: "Failed to connect to the room. Please check your connection.",
        variant: "destructive"
      });
    }
  };

  if (loading) {
    return (
      <div className="App min-h-screen bg-gradient-to-br from-slate-100 via-white to-teal-50">
        <Header />
        <SearchAndFilters 
          selectedLanguage={selectedLanguage}
          onLanguageChange={setSelectedLanguage}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
        />
        <div className="max-w-7xl mx-auto px-6 py-16 text-center">
          <Loader2 className="w-12 h-12 animate-spin text-teal-600 mx-auto mb-4" />
          <p className="text-slate-600 text-lg">Loading language rooms...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="App min-h-screen bg-gradient-to-br from-slate-100 via-white to-teal-50">
        <Header />
        <SearchAndFilters 
          selectedLanguage={selectedLanguage}
          onLanguageChange={setSelectedLanguage}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
        />
        <div className="max-w-7xl mx-auto px-6 py-16 text-center">
          <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
          <p className="text-slate-700 text-lg font-medium mb-2">Failed to load rooms</p>
          <p className="text-slate-600 mb-4">{error}</p>
          <button 
            onClick={refetch}
            className="bg-gradient-to-r from-teal-500 to-emerald-600 text-white px-6 py-2 rounded-lg hover:from-teal-600 hover:to-emerald-700 transition-all duration-300"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="App min-h-screen bg-gradient-to-br from-slate-100 via-white to-teal-50">
      <Header />
      <SearchAndFilters 
        selectedLanguage={selectedLanguage}
        onLanguageChange={setSelectedLanguage}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />
      
      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* Stats Section */}
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-slate-800 mb-2">
            Discover Language Partners
          </h1>
          <p className="text-slate-600">
            Connect with {total} active language learners from around the world
          </p>
        </div>

        {/* Results Count */}
        {rooms.length > 0 && (
          <div className="mb-6">
            <p className="text-slate-600 text-sm">
              Showing {rooms.length} room{rooms.length !== 1 ? 's' : ''} 
              {selectedLanguage !== 'all' && ` for ${selectedLanguage}`}
              {searchQuery && ` matching "${searchQuery}"`}
            </p>
          </div>
        )}

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {rooms.map((room) => (
            <UserCard 
              key={room.id} 
              group={{
                id: room.id,
                languages: room.languages,
                level: room.level,
                username: room.host_username,
                description: room.description,
                avatar: room.host_avatar,
                isOnline: room.host_is_online,
                isFull: room.is_full,
                participants: Array(room.participant_count).fill(0).map((_, i) => ({
                  avatar: `https://i.pravatar.cc/150?img=${Math.floor(Math.random() * 50)}`,
                  isOnline: Math.random() > 0.5
                }))
              }} 
              onJoinChat={handleJoinChat}
            />
          ))}
        </div>
        
        {rooms.length === 0 && (
          <div className="text-center py-16">
            <div className="w-16 h-16 bg-gradient-to-br from-teal-100 to-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <MessageCircle className="w-8 h-8 text-teal-600" />
            </div>
            <div className="text-slate-700 text-xl font-medium mb-2">No rooms found</div>
            <div className="text-slate-500 max-w-md mx-auto">
              Try adjusting your search terms or language filters to discover more language exchange opportunities.
            </div>
          </div>
        )}
      </main>

      <Toaster />
    </div>
  );
}

export default App;