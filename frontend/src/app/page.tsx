'use client';

import { useState, useEffect } from 'react';
import WalletConnect from '@/components/WalletConnect';
import CreateProposal from '@/components/CreateProposal';
import ProposalCard from '@/components/ProposalCard';
import { User, Proposal } from '@/types';
import { PolkadotService } from '@/lib/polkadot';
import { Vote, Users, Clock, TrendingUp } from 'lucide-react';

export default function Home() {
  const [user, setUser] = useState<User | null>(null);
  const [proposals, setProposals] = useState<Proposal[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [polkadotService] = useState(new PolkadotService());

  // Mock data for demonstration
  const mockProposals: Proposal[] = [
    {
      id: '1',
      title: 'Increase Treasury Funding for Development',
      description: 'Proposal to increase the treasury funding allocation for core development teams by 20% to accelerate ecosystem growth and innovation.',
      proposer: '5GrwvaEF5zXb26Fz9rcQpDWS57CtERHpNehXCPcNoHGKutQY',
      createdAt: Date.now() - 86400000, // 1 day ago
      endTime: Date.now() + 604800000, // 7 days from now
      status: 'active',
      votes: { yes: 1250, no: 320, abstain: 45 },
      totalVotes: 1615,
    },
    {
      id: '2',
      title: 'Implement Cross-Chain Governance',
      description: 'Enable governance decisions to be executed across multiple parachains, improving coordination and reducing fragmentation.',
      proposer: '5FHneW46xGXgs5mUiveU4sbTyGBzmstUspZC92UhjJM694ty',
      createdAt: Date.now() - 172800000, // 2 days ago
      endTime: Date.now() + 432000000, // 5 days from now
      status: 'active',
      votes: { yes: 890, no: 210, abstain: 30 },
      totalVotes: 1130,
    },
    {
      id: '3',
      title: 'Upgrade to Substrate 3.0',
      description: 'Proposal to upgrade the network to Substrate 3.0, bringing improved performance, new features, and enhanced security.',
      proposer: '5DAAnrj7VHTznn2AWBemMuyBwZWs6FUUjHdFLTkpY7Yx4qUP',
      createdAt: Date.now() - 259200000, // 3 days ago
      endTime: Date.now() - 86400000, // 1 day ago
      status: 'passed',
      votes: { yes: 2100, no: 450, abstain: 80 },
      totalVotes: 2630,
    },
  ];

  useEffect(() => {
    // Simulate loading proposals
    const loadProposals = async () => {
      setIsLoading(true);
      try {
        // In a real app, you would fetch from the blockchain
        // const blockchainProposals = await polkadotService.getProposals();
        // setProposals(blockchainProposals);
        
        // For demo purposes, using mock data
        setProposals(mockProposals);
      } catch (error) {
        console.error('Failed to load proposals:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadProposals();
  }, []);

  const handleVote = async (proposalId: string, vote: 'yes' | 'no' | 'abstain') => {
    if (!user) {
      alert('Please connect your wallet to vote');
      return;
    }

    try {
      const accounts = await polkadotService.getAccounts();
      const signer = accounts.find(acc => acc.address === user.address);
      
      if (!signer) {
        throw new Error('Signer not found');
      }

      await polkadotService.voteOnProposal(proposalId, vote, 1, signer);
      alert('Vote submitted successfully!');
      
      // Refresh proposals
      window.location.reload();
    } catch (error) {
      console.error('Failed to vote:', error);
      alert('Failed to submit vote. Please try again.');
    }
  };

  const handleProposalCreated = () => {
    // Refresh proposals
    window.location.reload();
  };

  const activeProposals = proposals.filter(p => p.status === 'active');
  const totalVotes = proposals.reduce((sum, p) => sum + p.totalVotes, 0);

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="border-b border-white/10 bg-black/20 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg flex items-center justify-center">
                <Vote className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white">Polkadot Voting</h1>
                <p className="text-sm text-gray-400">Decentralized Governance Platform</p>
              </div>
            </div>
            <WalletConnect onUserChange={setUser} />
          </div>
        </div>
      </header>

      {/* Stats */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 p-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-green-500/20 rounded-lg flex items-center justify-center">
                <Vote className="w-6 h-6 text-green-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-white">{proposals.length}</p>
                <p className="text-sm text-gray-400">Total Proposals</p>
              </div>
            </div>
          </div>

          <div className="bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 p-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center">
                <Clock className="w-6 h-6 text-blue-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-white">{activeProposals.length}</p>
                <p className="text-sm text-gray-400">Active Proposals</p>
              </div>
            </div>
          </div>

          <div className="bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 p-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-purple-500/20 rounded-lg flex items-center justify-center">
                <Users className="w-6 h-6 text-purple-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-white">{totalVotes}</p>
                <p className="text-sm text-gray-400">Total Votes</p>
              </div>
            </div>
          </div>

          <div className="bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 p-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-orange-500/20 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-orange-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-white">85%</p>
                <p className="text-sm text-gray-400">Participation Rate</p>
              </div>
            </div>
          </div>
        </div>

        {/* Create Proposal Button */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-3xl font-bold text-white mb-2">Proposals</h2>
            <p className="text-gray-400">Participate in decentralized governance</p>
          </div>
          <CreateProposal user={user} onProposalCreated={handleProposalCreated} />
        </div>

        {/* Proposals List */}
        {isLoading ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 p-6 animate-pulse">
                <div className="h-6 bg-white/10 rounded mb-4"></div>
                <div className="h-4 bg-white/10 rounded mb-2"></div>
                <div className="h-4 bg-white/10 rounded mb-4"></div>
                <div className="h-8 bg-white/10 rounded"></div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {proposals.map((proposal) => (
              <ProposalCard
                key={proposal.id}
                proposal={proposal}
                onVote={handleVote}
                userVote={undefined} // In a real app, you'd track user votes
              />
            ))}
          </div>
        )}

        {proposals.length === 0 && !isLoading && (
          <div className="text-center py-12">
            <Vote className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-white mb-2">No Proposals Yet</h3>
            <p className="text-gray-400">Be the first to create a proposal!</p>
          </div>
        )}
      </div>
    </div>
  );
}