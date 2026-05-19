
'use client';

import Image from 'next/image';
import { useState } from 'react';
import { CheckIcon, CopyIcon } from 'lucide-react';
import { ScaffoldBackground } from './components/ScaffoldBackground';

export default function Home() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText('npx create-toro@latest');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen text-white overflow-hidden relative">
      <ScaffoldBackground />
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-950/80 backdrop-blur-md border-b border-slate-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          {/* Logo + Brand Name */}
          <div className="flex items-center gap-3 group">
            <div className="w-10 h-10 relative shrink-0">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 400 400"
                width="100%"
                height="100%"
              >
                <defs>
                  <linearGradient id="topG" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#86EFAC" />
                    <stop offset="100%" stopColor="#4ADE80" />
                  </linearGradient>
                  <linearGradient id="leftG" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#22C55E" />
                    <stop offset="100%" stopColor="#16A34A" />
                  </linearGradient>
                  <linearGradient id="rightG" x1="100%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#16A34A" />
                    <stop offset="100%" stopColor="#15803D" />
                  </linearGradient>
                </defs>

                <g stroke="#CBD5E1" strokeWidth="2" fill="none" strokeLinecap="round">
                  <path d="M 78.76 130 L 200 60" />
                  <path d="M 78.76 200 L 260.62 95" />
                  <path d="M 78.76 270 L 321.24 130" />
                  <path d="M 139.38 305 L 321.24 200" />
                  <path d="M 200 340 L 321.24 270" />

                  <path d="M 200 60 L 321.24 130" />
                  <path d="M 139.38 95 L 321.24 200" />
                  <path d="M 78.76 130 L 321.24 270" />
                  <path d="M 78.76 200 L 260.62 305" />
                  <path d="M 78.76 270 L 200 340" />

                  <path d="M 78.76 130 L 78.76 270" />
                  <path d="M 139.38 95 L 139.38 305" />
                  <path d="M 200 60 L 200 340" />
                  <path d="M 260.62 95 L 260.62 305" />
                  <path d="M 321.24 130 L 321.24 270" />
                </g>

                <path
                  d="M 200 60 L 321.24 130 L 321.24 270 L 200 340 L 78.76 270 L 78.76 130 Z"
                  stroke="#94A3B8"
                  strokeWidth="4"
                  fill="none"
                  strokeLinejoin="round"
                />

                <g stroke="#FFFFFF" strokeWidth="3" strokeLinejoin="round">
                  <polygon points="200,200 139.38,165 200,130 260.62,165" fill="url(#topG)" />
                  <polygon points="200,200 139.38,165 139.38,235 200,270" fill="url(#leftG)" />
                  <polygon points="200,200 260.62,165 260.62,235 200,270" fill="url(#rightG)" />
                </g>

                <g fill="#FFFFFF" strokeWidth="2.5">
                  <g stroke="#94A3B8">
                    <circle cx="200" cy="60" r="5" />
                    <circle cx="321.24" cy="130" r="5" />
                    <circle cx="321.24" cy="270" r="5" />
                    <circle cx="200" cy="340" r="5" />
                    <circle cx="78.76" cy="270" r="5" />
                    <circle cx="78.76" cy="130" r="5" />
                  </g>
                </g>
              </svg>
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-emerald-400 to-emerald-500 bg-clip-text text-transparent">
              Scaffold-Toro
            </span>
          </div>

          {/* Links */}
          <div className="flex items-center gap-8">
            <a
              href="#"
              className="text-slate-300 hover:text-emerald-400 transition-colors duration-200 font-medium"
            >
              Docs
            </a>
            <a
              href="https://github.com/toronet-guidl/scaffold-toro"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-lg border border-slate-700 text-slate-300 hover:border-emerald-500 hover:text-emerald-400 hover:bg-emerald-950/20 transition-all duration-200 font-medium"
            >
              GitHub
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        {/* Background glow effects */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-1/2 -translate-x-1/2 w-96 h-96 bg-emerald-500/20 rounded-full blur-3xl opacity-20"></div>
        </div>

        <div className="relative max-w-4xl mx-auto text-center">
          {/* Main Headline */}
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold mb-6 leading-tight">
            <span className="bg-gradient-to-r from-emerald-300 via-emerald-400 to-emerald-500 bg-clip-text text-transparent">
              Everything you need
            </span>
            <br />
            <span className="text-slate-100">to build apps on Toronet</span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg sm:text-xl text-slate-400 mb-12 max-w-2xl mx-auto leading-relaxed">
            An opinionated, batteries-included development toolkit for building
            decentralized applications on the Toronet blockchain with NextJS,
            Foundry, Wagmi
          </p>

          {/* Terminal Block */}
          <div className="flex justify-center mb-12">
            <div className="w-full max-w-md">
              <div className="bg-slate-900/95 backdrop-blur-md border border-slate-700/60 rounded-lg overflow-hidden shadow-2xl hover:border-slate-600 transition-colors duration-200 ring-1 ring-emerald-500/10">
                {/* Terminal Header */}
                <div className="bg-slate-800/95 px-4 py-3 flex items-center gap-2 border-b border-slate-700/60">
                  <div className="w-3 h-3 rounded-full bg-red-500"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                  <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
                  <span className="text-xs text-slate-400 ml-auto">bash</span>
                </div>

                {/* Terminal Content */}
                <div className="px-6 py-6 font-mono text-sm">
                  <div className="flex items-center gap-3 group/terminal">
                    <span className="text-emerald-400">$</span>
                    <span className="text-slate-100">npx create-toro@latest</span>
                    <button
                      onClick={handleCopy}
                      className="ml-auto p-2 rounded-md hover:bg-slate-700 transition-all duration-200 opacity-0 group-hover/terminal:opacity-100 flex items-center justify-center"
                      aria-label="Copy to clipboard"
                    >
                      {copied ? (
                        <CheckIcon className="w-4 h-4 text-emerald-400" />
                      ) : (
                        <CopyIcon className="w-4 h-4 text-slate-400 hover:text-emerald-400" />
                      )}
                    </button>
                  </div>
                  <div className="mt-4 text-xs text-slate-500">
                    creating new Scaffold-Toro project...
                  </div>
                </div>
              </div>
              <p className="text-xs text-slate-500 mt-3 text-center">
                Hover and click to copy the command
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-slate-950 to-slate-900/50">
        <div className="max-w-6xl mx-auto">
          <div className="space-y-20">
            {/* Feature 1: Debug Contracts */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div className="md:order-2">
                {/* Visual mockup - Contract Debugger UI */}
                <div className="bg-slate-800/80 backdrop-blur-sm rounded-xl border border-slate-700 overflow-hidden shadow-2xl">
                  <div className="bg-slate-900/80 px-4 py-3 border-b border-slate-700 flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
                    <span className="text-xs font-mono text-slate-400">
                      debug @ contracts.toro
                    </span>
                  </div>
                  <div className="p-6 space-y-4">
                    {/* Event Log */}
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-mono text-slate-500">
                          event_log
                        </span>
                        <span className="px-2 py-1 text-xs bg-emerald-500/20 text-emerald-400 rounded border border-emerald-500/50">
                          LIVE
                        </span>
                      </div>
                      <div className="bg-slate-900/80 rounded p-3 space-y-1">
                        <div className="text-xs font-mono text-slate-400">
                          <span className="text-slate-600">&gt;</span>{' '}
                          <span className="text-emerald-400">Transfer</span>
                          {' (0x1a2b...)'}{' '}
                          <span className="text-slate-600">@</span>{' '}
                          <span className="text-amber-400">block 1234</span>
                        </div>
                        <div className="text-xs font-mono text-slate-400">
                          <span className="text-slate-600">&gt;</span>{' '}
                          <span className="text-emerald-400">Approval</span>
                          {' (0x3c4d...)'}{' '}
                          <span className="text-slate-600">@</span>{' '}
                          <span className="text-amber-400">block 1233</span>
                        </div>
                        <div className="text-xs font-mono text-slate-400">
                          <span className="text-slate-600">&gt;</span>{' '}
                          <span className="text-emerald-400">Mint</span>
                          {' (0x5e6f...)'}{' '}
                          <span className="text-slate-600">@</span>{' '}
                          <span className="text-amber-400">block 1232</span>
                        </div>
                      </div>
                    </div>

                    {/* Status */}
                    <div className="grid grid-cols-2 gap-3">
                      <div className="bg-slate-900/80 rounded p-2">
                        <div className="text-xs text-slate-500 mb-1">gas_used</div>
                        <div className="text-sm font-mono text-emerald-400">
                          125,432
                        </div>
                      </div>
                      <div className="bg-slate-900/80 rounded p-2">
                        <div className="text-xs text-slate-500 mb-1">status</div>
                        <div className="text-sm font-mono text-emerald-400">
                          ✓ Success
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="md:order-1">
                <h2 className="text-4xl font-bold mb-4 text-slate-100">
                  DEBUG CONTRACTS
                </h2>
                <p className="text-lg text-slate-400 leading-relaxed mb-6">
                  Experiment with Solidity using a frontend that adapts to your
                  smart contract. Debug and refine your smart contracts with a
                  live-updating frontend. Scaffold-toro is an ideal stack for
                  progressing from rapid prototyping to production-grade apps.
                </p>
                <div className="flex items-center gap-2 text-emerald-400 font-medium">
                  <span>Learn more</span>
                  <span className="text-xl">→</span>
                </div>
              </div>
            </div>

            {/* Feature 2: Tailwind Components */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div>
                {/* Visual mockup - Web3 Components */}
                <div className="space-y-4">
                  {/* Connect Wallet Button */}
                  <div className="bg-slate-800/80 backdrop-blur-sm rounded-lg p-6 border border-slate-700 hover:border-emerald-500/50 transition-all duration-200">
                    <button className="w-full py-3 px-4 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white rounded-lg font-medium hover:from-emerald-600 hover:to-emerald-700 transition-all duration-200 hover:shadow-lg hover:shadow-emerald-500/50">
                      Connect Wallet
                    </button>
                  </div>

                  {/* Balance Cards */}
                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-slate-800/80 backdrop-blur-sm rounded-lg p-4 border border-slate-700 hover:border-slate-600 transition-colors duration-200">
                      <div className="text-xs text-slate-500 mb-2">Balance</div>
                      <div className="text-xl font-mono text-emerald-400 font-bold">
                        5.234
                      </div>
                      <div className="text-xs text-slate-600 mt-1">TORO</div>
                    </div>
                    <div className="bg-slate-800/80 backdrop-blur-sm rounded-lg p-4 border border-slate-700 hover:border-slate-600 transition-colors duration-200">
                      <div className="text-xs text-slate-500 mb-2">Value</div>
                      <div className="text-xl font-mono text-emerald-400 font-bold">
                        $523.40
                      </div>
                      <div className="text-xs text-slate-600 mt-1">USD</div>
                    </div>
                  </div>

                  {/* Address Pill */}
                  <div className="bg-slate-800/80 backdrop-blur-sm rounded-lg p-4 border border-slate-700 hover:border-slate-600 transition-colors duration-200">
                    <div className="text-xs text-slate-500 mb-2">Address</div>
                    <div className="flex items-center justify-between gap-3">
                      <code className="text-sm font-mono text-slate-300 bg-slate-900 px-3 py-1 rounded">
                        0x1a2b...5e6f
                      </code>
                      <button className="p-1 hover:bg-slate-700 rounded transition-colors duration-200">
                        <CopyIcon className="w-4 h-4 text-slate-400 hover:text-emerald-400" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h2 className="text-4xl font-bold mb-4 text-slate-100">
                  Common web3 components in tailwind
                </h2>
                <p className="text-lg text-slate-400 leading-relaxed mb-6">
                  Accelerate your dapp development using our pre-built components
                  for common web3 use cases. Tailwind to style your dapp and give
                  it a modern and appealing design.
                </p>
                <div className="flex items-center gap-2 text-emerald-400 font-medium">
                  <span>Explore components</span>
                  <span className="text-xl">→</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Footer Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-slate-950 border-t border-slate-800/50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-slate-100">
            Ready to build on Toronet?
          </h2>
          <p className="text-lg text-slate-400 mb-8">
            Get started with Scaffold-Toro in minutes
          </p>
          <button
            onClick={handleCopy}
            className="inline-flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white rounded-lg font-medium hover:from-emerald-600 hover:to-emerald-700 transition-all duration-200 hover:shadow-lg hover:shadow-emerald-500/50 hover:scale-105"
          >
            {copied ? (
              <>
                <CheckIcon className="w-5 h-5" />
                Copied!
              </>
            ) : (
              <>
                <CopyIcon className="w-5 h-5" />
                Copy Command
              </>
            )}
          </button>
        </div>
      </section>
    </div>
  );
}
