'use client';

import { useState, useEffect } from 'react';
import { PolkadotService } from '@/lib/polkadot';
import { User } from '@/types';
import { formatAddress, formatBalance } from '@/lib/utils';
import { Wallet, LogOut, Copy, Check } from 'lucide-react';

interface WalletConnectProps {
  onUserChange: (user: User | null) => void;
}

export default function WalletConnect({ onUserChange }: WalletConnectProps) {
  const [user, setUser] = useState<User | null>(null);
  const [isConnecting, setIsConnecting] = useState(false);
  const [polkadotService] = useState(new PolkadotService());
  const [copied, setCopied] = useState(false);

  const connectWallet = async () => {
    setIsConnecting(true);
    try {
      const connected = await polkadotService.connect();
      if (connected) {
        const accounts = await polkadotService.getAccounts();
        const balance = await polkadotService.getBalance(accounts[0].address);
        
        const newUser: User = {
          address: accounts[0].address,
          balance,
          isConnected: true,
        };
        
        setUser(newUser);
        onUserChange(newUser);
      }
    } catch (error) {
      console.error('Failed to connect wallet:', error);
      alert('Failed to connect wallet. Please make sure you have the Polkadot.js extension installed.');
    } finally {
      setIsConnecting(false);
    }
  };

  const disconnectWallet = () => {
    setUser(null);
    onUserChange(null);
  };

  const copyAddress = async () => {
    if (user?.address) {
      await navigator.clipboard.writeText(user.address);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="flex items-center gap-4">
      {user ? (
        <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-lg p-3 border border-white/20">
          <div className="flex items-center gap-2">
            <Wallet className="w-5 h-5 text-green-400" />
            <div className="text-sm">
              <div className="font-medium">{formatAddress(user.address)}</div>
              <div className="text-xs text-gray-400">{formatBalance(user.balance)}</div>
            </div>
          </div>
          <button
            onClick={copyAddress}
            className="p-1 hover:bg-white/10 rounded transition-colors"
            title="Copy address"
          >
            {copied ? (
              <Check className="w-4 h-4 text-green-400" />
            ) : (
              <Copy className="w-4 h-4" />
            )}
          </button>
          <button
            onClick={disconnectWallet}
            className="p-1 hover:bg-red-500/20 rounded transition-colors"
            title="Disconnect"
          >
            <LogOut className="w-4 h-4 text-red-400" />
          </button>
        </div>
      ) : (
        <button
          onClick={connectWallet}
          disabled={isConnecting}
          className="flex items-center gap-2 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 disabled:opacity-50 disabled:cursor-not-allowed text-white px-4 py-2 rounded-lg font-medium transition-all duration-200 shadow-lg hover:shadow-xl"
        >
          <Wallet className="w-5 h-5" />
          {isConnecting ? 'Connecting...' : 'Connect Wallet'}
        </button>
      )}
    </div>
  );
}
