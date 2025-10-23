'use client';

import { Proposal } from '@/types';
import { formatTime, getTimeRemaining } from '@/lib/utils';
import { Clock, User, TrendingUp, TrendingDown, Minus } from 'lucide-react';

interface ProposalCardProps {
  proposal: Proposal;
  onVote: (proposalId: string, vote: 'yes' | 'no' | 'abstain') => void;
  userVote?: 'yes' | 'no' | 'abstain';
}

export default function ProposalCard({ proposal, onVote, userVote }: ProposalCardProps) {
  const timeRemaining = getTimeRemaining(proposal.endTime);
  const isActive = proposal.status === 'active';
  const totalVotes = proposal.votes.yes + proposal.votes.no + proposal.votes.abstain;
  const yesPercentage = totalVotes > 0 ? (proposal.votes.yes / totalVotes) * 100 : 0;
  const noPercentage = totalVotes > 0 ? (proposal.votes.no / totalVotes) * 100 : 0;

  const getStatusColor = () => {
    switch (proposal.status) {
      case 'active': return 'text-green-400';
      case 'passed': return 'text-blue-400';
      case 'rejected': return 'text-red-400';
      case 'executed': return 'text-purple-400';
      default: return 'text-gray-400';
    }
  };

  const getStatusBg = () => {
    switch (proposal.status) {
      case 'active': return 'bg-green-500/20 border-green-500/30';
      case 'passed': return 'bg-blue-500/20 border-blue-500/30';
      case 'rejected': return 'bg-red-500/20 border-red-500/30';
      case 'executed': return 'bg-purple-500/20 border-purple-500/30';
      default: return 'bg-gray-500/20 border-gray-500/30';
    }
  };

  return (
    <div className="bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 p-6 hover:bg-white/10 transition-all duration-200">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="text-xl font-semibold text-white mb-2">{proposal.title}</h3>
          <p className="text-gray-300 text-sm leading-relaxed">{proposal.description}</p>
        </div>
        <div className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusBg()} ${getStatusColor()}`}>
          {proposal.status.toUpperCase()}
        </div>
      </div>

      <div className="flex items-center gap-4 text-sm text-gray-400 mb-4">
        <div className="flex items-center gap-1">
          <User className="w-4 h-4" />
          <span>Proposed by {proposal.proposer.slice(0, 8)}...</span>
        </div>
        <div className="flex items-center gap-1">
          <Clock className="w-4 h-4" />
          <span>{isActive ? `${timeRemaining} left` : `Ended ${formatTime(proposal.endTime)}`}</span>
        </div>
      </div>

      {/* Voting Results */}
      <div className="mb-4">
        <div className="flex items-center justify-between text-sm mb-2">
          <span className="text-gray-300">Voting Results</span>
          <span className="text-gray-400">{totalVotes} votes</span>
        </div>
        
        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <TrendingUp className="w-4 h-4 text-green-400" />
            <div className="flex-1 bg-gray-700/50 rounded-full h-2">
              <div 
                className="bg-green-500 h-2 rounded-full transition-all duration-300"
                style={{ width: `${yesPercentage}%` }}
              />
            </div>
            <span className="text-green-400 text-sm font-medium">{yesPercentage.toFixed(1)}%</span>
          </div>
          
          <div className="flex items-center gap-3">
            <TrendingDown className="w-4 h-4 text-red-400" />
            <div className="flex-1 bg-gray-700/50 rounded-full h-2">
              <div 
                className="bg-red-500 h-2 rounded-full transition-all duration-300"
                style={{ width: `${noPercentage}%` }}
              />
            </div>
            <span className="text-red-400 text-sm font-medium">{noPercentage.toFixed(1)}%</span>
          </div>
          
          <div className="flex items-center gap-3">
            <Minus className="w-4 h-4 text-gray-400" />
            <div className="flex-1 bg-gray-700/50 rounded-full h-2">
              <div 
                className="bg-gray-500 h-2 rounded-full transition-all duration-300"
                style={{ width: `${100 - yesPercentage - noPercentage}%` }}
              />
            </div>
            <span className="text-gray-400 text-sm font-medium">
              {((proposal.votes.abstain / totalVotes) * 100).toFixed(1)}%
            </span>
          </div>
        </div>
      </div>

      {/* Vote Buttons */}
      {isActive && (
        <div className="flex gap-2">
          <button
            onClick={() => onVote(proposal.id, 'yes')}
            className={`flex-1 py-2 px-4 rounded-lg font-medium transition-all duration-200 ${
              userVote === 'yes'
                ? 'bg-green-600 text-white'
                : 'bg-green-500/20 text-green-400 hover:bg-green-500/30 border border-green-500/30'
            }`}
          >
            Vote Yes
          </button>
          <button
            onClick={() => onVote(proposal.id, 'no')}
            className={`flex-1 py-2 px-4 rounded-lg font-medium transition-all duration-200 ${
              userVote === 'no'
                ? 'bg-red-600 text-white'
                : 'bg-red-500/20 text-red-400 hover:bg-red-500/30 border border-red-500/30'
            }`}
          >
            Vote No
          </button>
          <button
            onClick={() => onVote(proposal.id, 'abstain')}
            className={`flex-1 py-2 px-4 rounded-lg font-medium transition-all duration-200 ${
              userVote === 'abstain'
                ? 'bg-gray-600 text-white'
                : 'bg-gray-500/20 text-gray-400 hover:bg-gray-500/30 border border-gray-500/30'
            }`}
          >
            Abstain
          </button>
        </div>
      )}
    </div>
  );
}
