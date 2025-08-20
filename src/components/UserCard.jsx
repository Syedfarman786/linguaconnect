import React from 'react';
import { Button } from './ui/button';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { MessageCircle, Users, Clock, Star } from 'lucide-react';

const UserCard = ({ group, onJoinChat }) => {
  const getLanguageDisplay = () => {
    if (group.languages.length === 1) {
      return group.languages[0];
    }
    return group.languages.join(' ↔ ');
  };

  const getLevelBadgeColor = () => {
    switch (group.level.toLowerCase()) {
      case 'advanced':
        return 'bg-gradient-to-r from-red-500 to-red-600 text-white';
      case 'upper advanced':
        return 'bg-gradient-to-r from-orange-500 to-orange-600 text-white';
      case 'intermediate':
        return 'bg-gradient-to-r from-yellow-500 to-yellow-600 text-white';
      default:
        return 'bg-gradient-to-r from-teal-500 to-emerald-600 text-white';
    }
  };

  const getCardGradient = () => {
    const gradients = [
      'from-blue-50 to-indigo-50',
      'from-emerald-50 to-teal-50',
      'from-purple-50 to-pink-50',
      'from-orange-50 to-red-50',
      'from-cyan-50 to-blue-50',
      'from-green-50 to-emerald-50'
    ];
    return gradients[group.id % gradients.length];
  };

  return (
    <div className={`bg-gradient-to-br ${getCardGradient()} backdrop-blur-sm rounded-2xl border border-white/50 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02] p-6 group`}>
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-gradient-to-r from-teal-400 to-emerald-500 rounded-full animate-pulse"></div>
            <span className="text-slate-800 font-semibold text-lg">{getLanguageDisplay()}</span>
          </div>
        </div>
        <div className={`px-3 py-1.5 rounded-full text-xs font-medium ${getLevelBadgeColor()}`}>
          {group.level}
          {(group.level === 'Advanced' || group.level === 'Upper Advanced') && (
            <Star className="w-3 h-3 ml-1 inline" />
          )}
        </div>
      </div>

      {/* Description */}
      <div className="text-slate-600 text-sm mb-6 min-h-[40px] leading-relaxed">
        {group.description || 'Join this language exchange room to practice and improve your skills!'}
      </div>

      {/* User Info */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          {/* Host Avatar */}
          <div className="relative">
            <Avatar className="w-12 h-12 border-3 border-white shadow-lg">
              <AvatarImage src={group.avatar} alt={group.username} />
              <AvatarFallback className="bg-gradient-to-br from-teal-500 to-emerald-600 text-white font-semibold">
                {group.initials || group.username?.substring(0, 2).toUpperCase()}
              </AvatarFallback>
            </Avatar>
            {group.isOnline && (
              <div className="absolute -bottom-0.5 -right-0.5 w-4 h-4 bg-green-500 rounded-full border-2 border-white shadow-sm"></div>
            )}
          </div>

          <div>
            <div className="text-slate-800 font-medium">{group.username}</div>
            <div className="text-slate-500 text-xs flex items-center">
              <Clock className="w-3 h-3 mr-1" />
              {group.isOnline ? 'Online now' : 'Last seen recently'}
            </div>
          </div>
        </div>

        {/* Participants */}
        {group.participants.length > 0 && (
          <div className="flex items-center space-x-2">
            <div className="flex -space-x-2">
              {group.participants.slice(0, 3).map((participant, index) => (
                <Avatar key={index} className="w-8 h-8 border-2 border-white shadow-sm">
                  <AvatarImage src={participant.avatar} />
                  <AvatarFallback className="bg-slate-400 text-white text-xs">
                    {participant.initials || 'U'}
                  </AvatarFallback>
                </Avatar>
              ))}
            </div>
            <div className="flex items-center text-slate-500 text-xs">
              <Users className="w-3 h-3 mr-1" />
              {group.participants.length + 1}
            </div>
          </div>
        )}
      </div>

      {/* Action Button */}
      <div className="flex justify-center pt-2">
        {group.isFull ? (
          <Button 
            disabled 
            className="w-full bg-slate-300 text-slate-500 cursor-not-allowed rounded-xl py-3"
          >
            Room Full
          </Button>
        ) : (
          <Button 
            onClick={() => onJoinChat(group)}
            className="w-full bg-gradient-to-r from-teal-500 to-emerald-600 hover:from-teal-600 hover:to-emerald-700 text-white transition-all duration-300 rounded-xl py-3 group-hover:shadow-lg flex items-center justify-center space-x-2"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Join Conversation</span>
          </Button>
        )}
      </div>
    </div>
  );
};

export default UserCard;