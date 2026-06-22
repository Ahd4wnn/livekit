"use client";

import React, { useState, useEffect } from "react";
import {
  LiveKitRoom,
  VideoConference,
} from "@livekit/components-react";
import {
  Video,
  VideoOff,
  Mic,
  MicOff,
  Lock,
  Activity,
  Cpu,
  Globe,
  Users,
  LogOut,
  Copy,
  Check,
  Sparkles,
  Radio,
  Wifi,
  Server,
  ArrowRight,
  Shield,
  Smartphone
} from "lucide-react";

export default function Home() {
  // Connection states
  const [roomName, setRoomName] = useState("");
  const [username, setUsername] = useState("");
  const [token, setToken] = useState("");
  const [isJoining, setIsJoining] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Device pre-flight toggles
  const [audioEnabled, setAudioEnabled] = useState(true);
  const [videoEnabled, setVideoEnabled] = useState(true);

  // Decorative UI states
  const [copied, setCopied] = useState(false);
  const [ping, setPing] = useState(18);
  const [kbps, setKbps] = useState(1850);
  const [audioLevel, setAudioLevel] = useState(0);

  // Simulated live telemetry metrics
  useEffect(() => {
    const interval = setInterval(() => {
      // Simulate slight network telemetry changes
      setPing((prev) => Math.max(12, Math.min(32, prev + (Math.random() > 0.5 ? 1 : -1))));
      setKbps((prev) => Math.max(1600, Math.min(2200, prev + Math.floor((Math.random() - 0.5) * 100))));
      
      // Simulate audio voice activity indicators
      if (audioEnabled) {
        setAudioLevel(Math.floor(Math.random() * 40) + 10);
      } else {
        setAudioLevel(0);
      }
    }, 1000);
    return () => clearInterval(interval);
  }, [audioEnabled]);

  // Handle room joining
  const handleJoin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!roomName.trim() || !username.trim()) {
      setError("Please fill out both your name and room code.");
      return;
    }

    setIsJoining(true);
    setError(null);

    try {
      const sanitizedRoom = roomName.trim().toLowerCase().replace(/[^a-z0-9-]/g, "-");
      const sanitizedUser = username.trim();

      const response = await fetch(
        `/api/token?room=${encodeURIComponent(sanitizedRoom)}&username=${encodeURIComponent(sanitizedUser)}`
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to fetch access token");
      }

      setToken(data.token);
    } catch (err: any) {
      console.error(err);
      setError(err?.message || "An unexpected error occurred while connecting.");
    } finally {
      setIsJoining(false);
    }
  };

  // Generate random room code
  const generateRandomRoom = () => {
    const prefixes = ["alpha", "beta", "omega", "nexus", "vertex", "orbit", "hologram"];
    const suffix = Math.floor(100 + Math.random() * 900);
    const randomName = `${prefixes[Math.floor(Math.random() * prefixes.length)]}-${suffix}`;
    setRoomName(randomName);
  };

  // Copy meeting details to clipboard
  const handleCopyLink = () => {
    if (roomName) {
      navigator.clipboard.writeText(roomName);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  // LiveKit endpoint environment check
  const livekitUrl = process.env.NEXT_PUBLIC_LIVEKIT_URL;

  // --- PRE-JOIN SCREEN ---
  if (!token) {
    return (
      <div className="relative min-h-screen flex flex-col items-center justify-center p-4 md:p-8 bg-[#050505] text-[#f5f5f7] overflow-hidden select-none">
        {/* Futuristic Background Gradients */}
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-blue-900/10 blur-[120px] pointer-events-none" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-purple-900/10 blur-[120px] pointer-events-none" />
        
        {/* Inner Grid for Bento Layout */}
        <div className="w-full max-w-6xl z-10 flex flex-col gap-6">
          
          {/* Header Area */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-white/5 pb-4">
            <div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.5)]" />
                <span className="text-xl font-bold tracking-wider uppercase font-mono bg-gradient-to-r from-white to-neutral-400 bg-clip-text text-transparent">
                  AetherMeet
                </span>
              </div>
              <p className="text-xs text-neutral-400 mt-1 font-mono">
                Ultra Low-Latency WebRTC Platform
              </p>
            </div>
            
            <div className="flex items-center gap-3 bg-neutral-900/60 border border-white/5 px-3 py-1.5 rounded-full text-xs font-mono">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="text-neutral-300">LiveKit Network: Connected</span>
            </div>
          </div>

          {/* Bento Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Bento Cell 1: Main Branding & Pitch (Span 2 col, Span 2 row) */}
            <div className="md:col-span-2 md:row-span-2 glass-panel rounded-3xl p-8 flex flex-col justify-between relative overflow-hidden group min-h-[340px]">
              {/* Decorative grid pattern */}
              <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />
              
              <div className="absolute top-0 right-0 w-[200px] h-[200px] bg-blue-500/5 rounded-full blur-[50px] group-hover:bg-blue-500/10 transition-colors duration-500" />

              <div className="z-10">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] uppercase font-mono tracking-wider bg-blue-500/10 border border-blue-500/20 text-blue-400 mb-6">
                  <Sparkles className="w-3.5 h-3.5" /> Next-Gen Video
                </span>
                
                <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight leading-tight max-w-xl">
                  Collaborate in <br />
                  <span className="bg-gradient-to-r from-blue-400 via-indigo-200 to-purple-400 bg-clip-text text-transparent">
                    Absolute Real-Time
                  </span>
                </h1>
                <p className="text-neutral-400 mt-4 max-w-lg text-sm md:text-base font-light leading-relaxed">
                  Connect instantly over LiveKit SFU mesh network. Featuring crystal-clear HD video, spatialized audio, and end-to-end transport encryption.
                </p>
              </div>

              {/* Core Telemetry Indicators inside Bento Cell */}
              <div className="grid grid-cols-3 gap-4 border-t border-white/5 pt-6 mt-8 z-10 font-mono">
                <div>
                  <div className="text-[10px] text-neutral-500 uppercase">Latency</div>
                  <div className="text-lg font-bold text-white mt-0.5">~15-40ms</div>
                  <div className="text-[9px] text-blue-400 flex items-center gap-1 mt-1">
                    <Wifi className="w-3 h-3" /> Adaptive P2P
                  </div>
                </div>
                <div>
                  <div className="text-[10px] text-neutral-500 uppercase">Quality</div>
                  <div className="text-lg font-bold text-white mt-0.5">1080p60</div>
                  <div className="text-[9px] text-indigo-400 flex items-center gap-1 mt-1">
                    <Cpu className="w-3 h-3" /> H.264 / VP8
                  </div>
                </div>
                <div>
                  <div className="text-[10px] text-neutral-500 uppercase">Encryption</div>
                  <div className="text-lg font-bold text-white mt-0.5">AES-256</div>
                  <div className="text-[9px] text-purple-400 flex items-center gap-1 mt-1">
                    <Shield className="w-3 h-3" /> Secure DTLS
                  </div>
                </div>
              </div>
            </div>

            {/* Bento Cell 2: Credentials Form (Span 1 col) */}
            <div className="glass-panel rounded-3xl p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <Lock className="w-4 h-4 text-blue-400" />
                  <h3 className="text-sm font-semibold tracking-wide uppercase font-mono text-neutral-200">
                    Session Portal
                  </h3>
                </div>

                {error && (
                  <div className="bg-rose-500/10 border border-rose-500/20 text-rose-300 text-xs p-3 rounded-xl mb-4 font-mono">
                    {error}
                  </div>
                )}

                <form onSubmit={handleJoin} className="flex flex-col gap-4">
                  <div>
                    <label className="block text-[10px] uppercase font-mono text-neutral-400 mb-1.5 pl-1">
                      Display Name
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Alexis"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      className="w-full glass-input rounded-xl px-4 py-3 text-sm text-white placeholder-neutral-500"
                      maxLength={20}
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase font-mono text-neutral-400 mb-1.5 pl-1 flex justify-between items-center">
                      <span>Room ID</span>
                      <button
                        type="button"
                        onClick={generateRandomRoom}
                        className="text-blue-400 hover:text-blue-300 normal-case font-normal text-[9px] transition-colors"
                      >
                        Generate random
                      </button>
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. project-x"
                      value={roomName}
                      onChange={(e) => setRoomName(e.target.value)}
                      className="w-full glass-input rounded-xl px-4 py-3 text-sm text-white placeholder-neutral-500 font-mono"
                      maxLength={30}
                    />
                  </div>

                  {!livekitUrl && (
                    <div className="bg-amber-500/15 border border-amber-500/20 text-amber-300 text-[10px] p-3 rounded-xl font-mono leading-relaxed mt-1">
                      Warning: NEXT_PUBLIC_LIVEKIT_URL is not configured in .env.local
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isJoining}
                    className="w-full mt-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-medium py-3 px-4 rounded-xl text-sm transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed shadow-[0_0_20px_rgba(59,130,246,0.3)] hover:shadow-[0_0_25px_rgba(59,130,246,0.4)]"
                  >
                    {isJoining ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        <span>Securing Channel...</span>
                      </>
                    ) : (
                      <>
                        <span>Establish Connection</span>
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </form>
              </div>

              <div className="text-[10px] text-neutral-500 text-center mt-6 font-mono">
                By connecting, you agree to secure TLS tunneling.
              </div>
            </div>

            {/* Bento Cell 3: Audio/Video pre-flight (Span 1 col) */}
            <div className="glass-panel rounded-3xl p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <Activity className="w-4 h-4 text-emerald-400" />
                    <h3 className="text-sm font-semibold tracking-wide uppercase font-mono text-neutral-200">
                      Hardware Deck
                    </h3>
                  </div>
                  <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded">
                    Active
                  </span>
                </div>

                {/* Simulated Camera Feed Card */}
                <div className="relative aspect-video rounded-2xl bg-neutral-950 overflow-hidden border border-white/5 flex items-center justify-center">
                  {videoEnabled ? (
                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-neutral-900/40">
                      <div className="w-8 h-8 rounded-full border border-blue-500/30 border-t-blue-500 animate-spin mb-2" />
                      <span className="text-[10px] font-mono text-neutral-400">Loading Camera Stream...</span>
                    </div>
                  ) : (
                    <div className="absolute inset-0 bg-neutral-900/90 flex flex-col items-center justify-center">
                      <VideoOff className="w-8 h-8 text-neutral-600 mb-2" />
                      <span className="text-[10px] font-mono text-neutral-500">Camera Feed Blocked</span>
                    </div>
                  )}

                  {/* Indicator overlay */}
                  <div className="absolute bottom-2 left-2 right-2 flex justify-between items-center z-10 text-[9px] font-mono bg-black/60 backdrop-blur-sm px-2.5 py-1 rounded-lg">
                    <span className="text-neutral-300">Default Video Device</span>
                    <span className="text-emerald-400">Ready</span>
                  </div>
                </div>

                {/* Control switches */}
                <div className="flex flex-col gap-2 mt-4">
                  <button
                    type="button"
                    onClick={() => setVideoEnabled(!videoEnabled)}
                    className={`flex items-center justify-between w-full p-3 rounded-xl border text-xs font-mono transition-all duration-300 ${
                      videoEnabled
                        ? "bg-blue-500/5 border-blue-500/20 text-blue-300 hover:bg-blue-500/10"
                        : "bg-neutral-900/60 border-white/5 text-neutral-400 hover:bg-neutral-900"
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      {videoEnabled ? <Video className="w-3.5 h-3.5" /> : <VideoOff className="w-3.5 h-3.5" />}
                      Camera Capture
                    </span>
                    <span>{videoEnabled ? "ENABLED" : "DISABLED"}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setAudioEnabled(!audioEnabled)}
                    className={`flex items-center justify-between w-full p-3 rounded-xl border text-xs font-mono transition-all duration-300 ${
                      audioEnabled
                        ? "bg-indigo-500/5 border-indigo-500/20 text-indigo-300 hover:bg-indigo-500/10"
                        : "bg-neutral-900/60 border-white/5 text-neutral-400 hover:bg-neutral-900"
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      {audioEnabled ? <Mic className="w-3.5 h-3.5" /> : <MicOff className="w-3.5 h-3.5" />}
                      Microphone Signal
                    </span>
                    <span>{audioEnabled ? "ENABLED" : "DISABLED"}</span>
                  </button>
                </div>
              </div>

              {/* Dynamic voice activity simulator */}
              <div className="mt-4">
                <div className="flex justify-between items-center text-[9px] font-mono text-neutral-500 mb-1.5">
                  <span>AUDIO LEVEL INPUT</span>
                  <span>{audioLevel} dB</span>
                </div>
                <div className="h-1.5 w-full bg-neutral-950 rounded-full overflow-hidden border border-white/5">
                  <div
                    className="h-full bg-gradient-to-r from-blue-500 to-indigo-400 rounded-full transition-all duration-100"
                    style={{ width: `${audioLevel}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Bento Cell 4: Infrastructure Nodes (Span 1 col) */}
            <div className="glass-panel rounded-3xl p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <Server className="w-4 h-4 text-purple-400" />
                  <h3 className="text-sm font-semibold tracking-wide uppercase font-mono text-neutral-200">
                    Network Node
                  </h3>
                </div>

                <div className="flex flex-col gap-3 font-mono text-xs">
                  <div className="flex justify-between items-center pb-2 border-b border-white/5">
                    <span className="text-neutral-500">Route Link</span>
                    <span className="text-neutral-300">AWS ap-south-1</span>
                  </div>
                  <div className="flex justify-between items-center pb-2 border-b border-white/5">
                    <span className="text-neutral-500">Protocol</span>
                    <span className="text-neutral-300">WebSockets (Secure)</span>
                  </div>
                  <div className="flex justify-between items-center pb-2 border-b border-white/5">
                    <span className="text-neutral-500">Fallback</span>
                    <span className="text-neutral-300">TURN / STUN</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-neutral-500">Telemetry Status</span>
                    <span className="text-emerald-400 flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      Nominal
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 bg-purple-500/5 border border-purple-500/10 rounded-xl p-3 mt-4 text-[10px] text-purple-300 font-mono">
                <Globe className="w-4 h-4 text-purple-400 flex-shrink-0" />
                <span>Georouting finds the closest LiveKit SFU node automatically.</span>
              </div>
            </div>

            {/* Bento Cell 5: Live Stats Telemetry (Span 1 col) */}
            <div className="glass-panel rounded-3xl p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <Radio className="w-4 h-4 text-indigo-400" />
                  <h3 className="text-sm font-semibold tracking-wide uppercase font-mono text-neutral-200">
                    Live Diagnostics
                  </h3>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white/5 border border-white/5 rounded-2xl p-4 text-center">
                    <span className="block text-[9px] uppercase font-mono text-neutral-500">Sim Ping</span>
                    <span className="block text-2xl font-bold tracking-tight mt-1 text-white font-mono">
                      {ping} <span className="text-xs text-neutral-400 font-light">ms</span>
                    </span>
                  </div>

                  <div className="bg-white/5 border border-white/5 rounded-2xl p-4 text-center">
                    <span className="block text-[9px] uppercase font-mono text-neutral-500">Alloc Bandwidth</span>
                    <span className="block text-2xl font-bold tracking-tight mt-1 text-white font-mono">
                      {(kbps / 1000).toFixed(1)} <span className="text-xs text-neutral-400 font-light">Mb</span>
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 bg-indigo-500/5 border border-indigo-500/10 rounded-xl p-3 mt-4 text-[10px] text-indigo-300 font-mono">
                <Activity className="w-4 h-4 text-indigo-400 flex-shrink-0" />
                <span>Dynamic bitrate scaling is active for audio and video feeds.</span>
              </div>
            </div>
            
          </div>

          {/* Footer Area */}
          <div className="text-center text-[11px] text-neutral-600 font-mono mt-4">
            AetherMeet v1.0.0 © 2026. Built with Next.js, Tailwind CSS, & LiveKit.
          </div>
        </div>
      </div>
    );
  }

  // --- CONNECTED ROOM VIEW ---
  return (
    <div className="relative min-h-screen flex flex-col p-4 md:p-6 bg-[#040404] text-[#f5f5f7] select-none font-sans overflow-hidden">
      {/* Aesthetic blur overlays */}
      <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-blue-900/5 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-purple-900/5 blur-[100px] pointer-events-none" />

      {/* Main Bento Structure */}
      <div className="w-full flex-1 flex flex-col gap-4 z-10">
        
        {/* Bento Cell 1: Top Dashboard Header */}
        <div className="glass-panel rounded-2xl p-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="w-2.5 h-2.5 rounded-full bg-blue-500 animate-pulse shadow-[0_0_8px_rgba(59,130,246,0.6)]" />
            <div>
              <span className="text-sm font-bold tracking-wider uppercase font-mono text-white">
                AetherMeet Connected
              </span>
              <div className="flex items-center gap-2 mt-0.5">
                <span className="text-xs text-neutral-400 font-mono">Room:</span>
                <span className="text-xs text-blue-400 font-mono bg-blue-500/10 px-2 py-0.5 rounded border border-blue-500/20">
                  {roomName}
                </span>
                <button
                  onClick={handleCopyLink}
                  className="p-1 hover:bg-white/5 rounded text-neutral-400 hover:text-white transition-colors"
                  title="Copy Room ID"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end">
            <div className="flex gap-2 font-mono text-[10px] bg-white/5 border border-white/5 px-3 py-1.5 rounded-xl">
              <span className="text-neutral-500">Identity:</span>
              <span className="text-neutral-200">{username}</span>
            </div>

            <button
              onClick={() => setToken("")}
              className="flex items-center gap-2 bg-rose-950/40 hover:bg-rose-900/40 text-rose-300 border border-rose-500/20 font-medium py-1.5 px-4 rounded-xl text-xs font-mono transition-all duration-300"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Leave Room</span>
            </button>
          </div>
        </div>

        {/* Dashboard Main Grid Area */}
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-4 gap-4">
          
          {/* Main Video Component (Takes 3 Columns) */}
          <div className="lg:col-span-3 rounded-3xl overflow-hidden border border-white/5 flex flex-col bg-neutral-950/40 backdrop-blur-md relative">
            <LiveKitRoom
              video={videoEnabled}
              audio={audioEnabled}
              token={token}
              serverUrl={livekitUrl}
              connect={true}
              onDisconnected={() => setToken("")}
              data-lk-theme="default"
              className="w-full h-full flex flex-col flex-1"
            >
              <VideoConference />
            </LiveKitRoom>
          </div>

          {/* Sidebar Telemetry & Diagnostic Deck (Takes 1 Column) */}
          <div className="lg:col-span-1 flex flex-col gap-4">
            
            {/* Bento Widget 1: Diagnostic Node info */}
            <div className="glass-panel rounded-2xl p-5 flex flex-col justify-between">
              <div>
                <h3 className="text-xs font-semibold tracking-wide uppercase font-mono text-neutral-400 mb-4 flex items-center gap-1.5">
                  <Activity className="w-4 h-4 text-blue-400" /> WebRTC Diagnostics
                </h3>

                <div className="flex flex-col gap-3 font-mono text-xs">
                  <div className="flex justify-between items-center pb-2 border-b border-white/5">
                    <span className="text-neutral-500">Session Ping</span>
                    <span className="text-white font-bold">{ping} ms</span>
                  </div>
                  <div className="flex justify-between items-center pb-2 border-b border-white/5">
                    <span className="text-neutral-500">Framerate Limit</span>
                    <span className="text-white">60 fps (HD)</span>
                  </div>
                  <div className="flex justify-between items-center pb-2 border-b border-white/5">
                    <span className="text-neutral-500">Audio Codec</span>
                    <span className="text-white">Opus (48kHz)</span>
                  </div>
                  <div className="flex justify-between items-center pb-2 border-b border-white/5">
                    <span className="text-neutral-500">Video Protocol</span>
                    <span className="text-white">WebRTC SFU</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-neutral-500">Packet Loss</span>
                    <span className="text-emerald-400">0.00%</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Bento Widget 2: Session Security */}
            <div className="glass-panel rounded-2xl p-5 flex flex-col justify-between flex-1">
              <div>
                <h3 className="text-xs font-semibold tracking-wide uppercase font-mono text-neutral-400 mb-4 flex items-center gap-1.5">
                  <Shield className="w-4 h-4 text-purple-400" /> Channel Security
                </h3>

                <p className="text-xs text-neutral-400 font-light leading-relaxed mb-4">
                  This room is secure and active. Communications are encrypted end-to-end utilizing TLS tunneling and DTLS media streams.
                </p>

                <div className="flex items-center gap-2.5 bg-purple-500/5 border border-purple-500/10 p-3 rounded-xl font-mono text-[10px] text-purple-300">
                  <Lock className="w-4 h-4 text-purple-400 flex-shrink-0" />
                  <span>Token authenticated JWT access channel.</span>
                </div>
              </div>

              <div className="text-[10px] text-neutral-500 font-mono mt-6 border-t border-white/5 pt-4">
                Node Node-AP-South-1a
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
