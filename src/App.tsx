import React, { useState } from 'react';
import { 
  Bot, Search, Plus, X, Users, Settings, LayoutDashboard, 
  Zap, Shield, Code, PenTool, Database, ChevronRight, 
  Sparkles, Layers
} from 'lucide-react';

type Agent = {
  id: string;
  name: string;
  role: string;
  description: string;
  capabilities: string[];
  icon: React.ElementType;
  color: string;
  bgColor: string;
};

const AGENTS: Agent[] = [
  {
    id: '1',
    name: 'Atlas',
    role: 'Data Analyst',
    description: 'Processes large datasets and extracts actionable insights.',
    capabilities: ['SQL', 'Python', 'Data Viz', 'Stats'],
    icon: Database,
    color: 'text-blue-600',
    bgColor: 'bg-blue-100',
  },
  {
    id: '2',
    name: 'Cipher',
    role: 'Security Specialist',
    description: 'Audits code and infrastructure for vulnerabilities.',
    capabilities: ['Pen Testing', 'Code Review', 'Compliance'],
    icon: Shield,
    color: 'text-red-600',
    bgColor: 'bg-red-100',
  },
  {
    id: '3',
    name: 'Nova',
    role: 'Creative Writer',
    description: 'Generates engaging copy, articles, and marketing materials.',
    capabilities: ['Copywriting', 'SEO', 'Storytelling'],
    icon: PenTool,
    color: 'text-purple-600',
    bgColor: 'bg-purple-100',
  },
  {
    id: '4',
    name: 'Forge',
    role: 'Software Engineer',
    description: 'Writes, refactors, and optimizes application code.',
    capabilities: ['TypeScript', 'React', 'Node.js', 'Architecture'],
    icon: Code,
    color: 'text-emerald-600',
    bgColor: 'bg-emerald-100',
  },
  {
    id: '5',
    name: 'Spark',
    role: 'Task Automator',
    description: 'Creates workflows and connects APIs to automate repetitive tasks.',
    capabilities: ['API Integration', 'Workflow Design', 'Scripting'],
    icon: Zap,
    color: 'text-amber-600',
    bgColor: 'bg-amber-100',
  },
];

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [team, setTeam] = useState<Agent[]>([]);
  const [activeTab, setActiveTab] = useState('catalog');

  const filteredAgents = AGENTS.filter(agent => 
    agent.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    agent.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
    agent.capabilities.some(c => c.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const addToTeam = (agent: Agent) => {
    if (!team.find(a => a.id === agent.id)) {
      setTeam([...team, agent]);
    }
  };

  const removeFromTeam = (agentId: string) => {
    setTeam(team.filter(a => a.id !== agentId));
  };

  return (
    <div className="flex h-screen bg-slate-50 text-slate-900 font-sans overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-slate-200 flex flex-col">
        <div className="p-6 flex items-center gap-3 border-b border-slate-100">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center text-white shadow-sm">
            <Bot size={24} />
          </div>
          <div>
            <h1 className="font-bold text-xl tracking-tight text-slate-900">Bond</h1>
            <p className="text-[10px] font-medium text-slate-500 uppercase tracking-wider">Agent Builder</p>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          <button 
            onClick={() => setActiveTab('dashboard')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${activeTab === 'dashboard' ? 'bg-blue-50 text-blue-700' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'}`}
          >
            <LayoutDashboard size={18} />
            Dashboard
          </button>
          <button 
            onClick={() => setActiveTab('catalog')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${activeTab === 'catalog' ? 'bg-blue-50 text-blue-700' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'}`}
          >
            <Layers size={18} />
            Capability Catalog
          </button>
          <button 
            onClick={() => setActiveTab('teams')}
            className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${activeTab === 'teams' ? 'bg-blue-50 text-blue-700' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'}`}
          >
            <div className="flex items-center gap-3">
              <Users size={18} />
              My Teams
            </div>
            {team.length > 0 && (
              <span className="bg-blue-100 text-blue-700 py-0.5 px-2 rounded-full text-xs font-bold">
                {team.length}
              </span>
            )}
          </button>
        </nav>

        <div className="p-4 border-t border-slate-100">
          <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors">
            <Settings size={18} />
            Settings
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-full overflow-hidden">
        {/* Header */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 shrink-0">
          <h2 className="text-lg font-semibold text-slate-800">
            {activeTab === 'catalog' ? 'Agent Catalog' : activeTab === 'teams' ? 'Team Builder' : 'Dashboard'}
          </h2>
          
          <div className="flex items-center gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
              <input 
                type="text" 
                placeholder="Search capabilities, roles..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9 pr-4 py-2 bg-slate-100 border-transparent rounded-lg text-sm focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all w-64"
              />
            </div>
            <button className="bg-slate-900 hover:bg-slate-800 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2 shadow-sm">
              <Sparkles size={16} />
              Auto-Assemble
            </button>
          </div>
        </header>

        {/* Content Area - Split Layout */}
        <div className="flex-1 flex overflow-hidden">
          
          {/* Catalog Section */}
          <div className="flex-1 overflow-y-auto p-8">
            <div className="mb-6">
              <h3 className="text-xl font-bold text-slate-900 mb-1">Available Agents</h3>
              <p className="text-sm text-slate-500">Select agents with the right capabilities for your project.</p>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
              {filteredAgents.map(agent => {
                const isSelected = team.some(a => a.id === agent.id);
                const Icon = agent.icon;
                
                return (
                  <div 
                    key={agent.id} 
                    className={`bg-white rounded-xl border p-5 transition-all duration-200 hover:shadow-md ${isSelected ? 'border-blue-500 ring-1 ring-blue-500' : 'border-slate-200 hover:border-slate-300'}`}
                  >
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex items-center gap-4">
                        <div className={`w-12 h-12 rounded-xl ${agent.bgColor} ${agent.color} flex items-center justify-center`}>
                          <Icon size={24} />
                        </div>
                        <div>
                          <h4 className="font-bold text-slate-900">{agent.name}</h4>
                          <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">{agent.role}</p>
                        </div>
                      </div>
                      <button 
                        onClick={() => isSelected ? removeFromTeam(agent.id) : addToTeam(agent)}
                        className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${isSelected ? 'bg-slate-100 text-slate-600 hover:bg-slate-200' : 'bg-blue-50 text-blue-600 hover:bg-blue-100'}`}
                      >
                        {isSelected ? <X size={16} /> : <Plus size={16} />}
                      </button>
                    </div>
                    
                    <p className="text-sm text-slate-600 mb-4 line-clamp-2">
                      {agent.description}
                    </p>
                    
                    <div className="flex flex-wrap gap-2">
                      {agent.capabilities.map(cap => (
                        <span key={cap} className="px-2 py-1 bg-slate-100 text-slate-600 rounded-md text-xs font-medium">
                          {cap}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}
              
              {filteredAgents.length === 0 && (
                <div className="col-span-full py-12 text-center">
                  <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-400">
                    <Search size={24} />
                  </div>
                  <h3 className="text-lg font-medium text-slate-900 mb-1">No agents found</h3>
                  <p className="text-slate-500">Try adjusting your search terms.</p>
                </div>
              )}
            </div>
          </div>

          {/* Team Builder Sidebar */}
          <div className="w-80 bg-white border-l border-slate-200 flex flex-col shadow-[-4px_0_24px_rgba(0,0,0,0.02)] z-10">
            <div className="p-6 border-b border-slate-100">
              <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <Users size={20} className="text-blue-500" />
                Current Team
              </h3>
              <p className="text-sm text-slate-500 mt-1">
                {team.length === 0 ? 'No agents selected yet.' : `${team.length} agent${team.length > 1 ? 's' : ''} ready for deployment.`}
              </p>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-slate-50/50">
              {team.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center p-6 border-2 border-dashed border-slate-200 rounded-xl">
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-slate-300 mb-3 shadow-sm">
                    <Plus size={24} />
                  </div>
                  <p className="text-sm font-medium text-slate-600">Build your dream team</p>
                  <p className="text-xs text-slate-400 mt-1">Click the + icon on any agent to add them here.</p>
                </div>
              ) : (
                team.map(agent => {
                  const Icon = agent.icon;
                  return (
                    <div key={`team-${agent.id}`} className="bg-white p-3 rounded-lg border border-slate-200 shadow-sm flex items-center gap-3 group">
                      <div className={`w-10 h-10 rounded-lg ${agent.bgColor} ${agent.color} flex items-center justify-center shrink-0`}>
                        <Icon size={20} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-semibold text-sm text-slate-900 truncate">{agent.name}</h4>
                        <p className="text-xs text-slate-500 truncate">{agent.role}</p>
                      </div>
                      <button 
                        onClick={() => removeFromTeam(agent.id)}
                        className="w-7 h-7 rounded-full flex items-center justify-center text-slate-400 hover:text-red-500 hover:bg-red-50 opacity-0 group-hover:opacity-100 transition-all"
                      >
                        <X size={14} />
                      </button>
                    </div>
                  );
                })
              )}
            </div>

            <div className="p-6 border-t border-slate-100 bg-white">
              <button 
                disabled={team.length === 0}
                className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-slate-200 disabled:text-slate-400 text-white py-3 rounded-xl font-semibold text-sm transition-colors flex items-center justify-center gap-2 shadow-sm disabled:shadow-none"
              >
                Deploy Team
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
