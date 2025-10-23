export interface Proposal {
  id: string;
  title: string;
  description: string;
  proposer: string;
  createdAt: number;
  endTime: number;
  status: 'active' | 'passed' | 'rejected' | 'executed';
  votes: {
    yes: number;
    no: number;
    abstain: number;
  };
  totalVotes: number;
}

export interface Vote {
  proposalId: string;
  voter: string;
  vote: 'yes' | 'no' | 'abstain';
  conviction: number;
  timestamp: number;
}

export interface User {
  address: string;
  balance: string;
  isConnected: boolean;
}

export interface PolkadotConfig {
  wsEndpoint: string;
  types: Record<string, any>;
}
