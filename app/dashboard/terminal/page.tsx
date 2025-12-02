'use client';

import { useState, useEffect, useRef } from 'react';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import { useI18n } from '@/contexts/I18nProvider';
import { FiTerminal, FiCommand, FiCpu, FiHardDrive, FiWifi, FiActivity } from 'react-icons/fi';

export default function TerminalPage() {
  const { t } = useI18n();
  const [isClient, setIsClient] = useState(false);
  const [command, setCommand] = useState('');
  const [commandHistory, setCommandHistory] = useState<string[]>([
    'CYBER NEXUS TERMINAL v2.0.1',
    'Type "help" for available commands',
    '',
    '> System initialized successfully',
    '> Database connection established',
    '> Security protocols activated',
    '> Ready for commands...'
  ]);
  const [currentDirectory, setCurrentDirectory] = useState('/root/cyber-nexus');
  const terminalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    // Auto-scroll to bottom
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [commandHistory]);

  const executeCommand = (cmd: string) => {
    const trimmedCmd = cmd.trim().toLowerCase();
    let output = '';

    switch (trimmedCmd) {
      case 'help':
        output = `Available commands:
  help     - Show this help message
  status   - Show system status
  ls       - List directory contents
  cd       - Change directory
  clear    - Clear terminal
  ps       - Show running processes
  netstat  - Show network statistics
  df       - Show disk usage
  uptime   - Show system uptime
  whoami   - Show current user
  date     - Show current date and time`;
        break;
        
      case 'status':
        output = `System Status:
  CPU Usage: 25%
  Memory: 68% used
  Disk: 45% used
  Network: Online
  Uptime: 24h 15m
  Processes: 156 running`;
        break;
        
      case 'ls':
        output = `drwxr-xr-x  2 root root 4096 Jan 15 14:30 config
drwxr-xr-x  2 root root 4096 Jan 15 14:30 database
drwxr-xr-x  2 root root 4096 Jan 15 14:30 logs
-rw-r--r--  1 root root  234 Jan 15 14:30 system.conf
-rw-r--r--  1 root root  567 Jan 15 14:30 backup.sh`;
        break;
        
      case 'ps':
        output = `  PID TTY          TIME CMD
 1234 pts/0    00:00:01 node
 1235 pts/0    00:00:02 nginx
 1236 pts/0    00:00:01 mongodb
 1237 pts/0    00:00:03 redis
 1238 pts/0    00:00:01 next`;
        break;
        
      case 'netstat':
        output = `Active Internet connections:
tcp        0      0 0.0.0.0:3000            0.0.0.0:*               LISTEN
tcp        0      0 0.0.0.0:80              0.0.0.0:*               LISTEN
tcp        0      0 0.0.0.0:443             0.0.0.0:*               LISTEN
tcp        0      0 127.0.0.1:27017         0.0.0.0:*               LISTEN`;
        break;
        
      case 'df':
        output = `Filesystem     1K-blocks    Used Available Use% Mounted on
/dev/sda1       10485760 4718592   5767168  45% /
tmpfs            2048000       0   2048000   0% /dev/shm
/dev/sdb1       20971520 10485760  10485760  50% /data`;
        break;
        
      case 'uptime':
        output = `14:30:45 up 24 days, 15 min,  1 user,  load average: 0.45, 0.32, 0.28`;
        break;
        
      case 'whoami':
        output = `root`;
        break;
        
      case 'date':
        output = new Date().toString();
        break;
        
      case 'clear':
        setCommandHistory(['CYBER NEXUS TERMINAL v2.0.1', 'Terminal cleared']);
        return;
        
      default:
        if (trimmedCmd.startsWith('cd ')) {
          const dir = trimmedCmd.substring(3);
          if (dir === '..') {
            setCurrentDirectory('/root');
            output = 'Changed to /root';
          } else if (dir === 'config' || dir === 'database' || dir === 'logs') {
            setCurrentDirectory(`/root/cyber-nexus/${dir}`);
            output = `Changed to ${currentDirectory}/${dir}`;
          } else {
            output = `Directory not found: ${dir}`;
          }
        } else if (trimmedCmd !== '') {
          output = `Command not found: ${cmd}. Type 'help' for available commands.`;
        }
        break;
    }

    if (output) {
      setCommandHistory(prev => [...prev, `${currentDirectory}> ${cmd}`, output]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (command.trim()) {
      executeCommand(command);
      setCommand('');
    }
  };

  return (
    <DashboardLayout title="[TERMINAL]" description="[SYSTEM TERMINAL]">
      <div className="p-6">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-black bg-gradient-to-r from-cyan-400 via-pink-500 to-yellow-400 bg-clip-text text-transparent">
            [CYBER TERMINAL]
          </h1>
          <p className="text-cyan-400/60 font-mono mt-2">Advanced system control interface</p>
        </div>

        {/* Terminal Container */}
        <div className="bg-black/90 border border-cyan-400/50 rounded-xl overflow-hidden backdrop-blur-xl">
          {/* Terminal Header */}
          <div className="bg-black/60 border-b border-cyan-400/30 p-3 flex items-center space-x-2">
            <div className="flex space-x-2">
              <div className="w-3 h-3 bg-red-500 rounded-full"></div>
              <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
            </div>
            <div className="flex-1 text-center">
              <span className="text-cyan-400 font-mono text-sm">CYBER NEXUS TERMINAL</span>
            </div>
            <div className="flex items-center space-x-2">
              <FiActivity className="h-4 w-4 text-green-400" />
              <span className="text-green-400 font-mono text-xs">CONNECTED</span>
            </div>
          </div>

          {/* Terminal Body */}
          <div 
            ref={terminalRef}
            className="p-4 h-96 overflow-y-auto font-mono text-sm"
            style={{ minHeight: '400px' }}
          >
            {commandHistory.map((line, index) => (
              <div key={index} className="mb-1">
                {line.startsWith('>') ? (
                  <span className="text-green-400">{line}</span>
                ) : line.includes('CYBER NEXUS TERMINAL') ? (
                  <span className="text-cyan-400 font-black">{line}</span>
                ) : line.includes('> ') ? (
                  <span className="text-cyan-300">{line}</span>
                ) : (
                  <span className="text-gray-300">{line}</span>
                )}
              </div>
            ))}
            
            {/* Command Input */}
            <form onSubmit={handleSubmit} className="flex items-center">
              <span className="text-cyan-400 mr-2">{currentDirectory}&gt;</span>
              <input
                type="text"
                value={command}
                onChange={(e) => setCommand(e.target.value)}
                className="flex-1 bg-transparent outline-none text-cyan-300 placeholder-cyan-400/50"
                placeholder="Enter command..."
                autoFocus
              />
            </form>
          </div>

          {/* Terminal Footer */}
          <div className="bg-black/60 border-t border-cyan-400/30 p-2 flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-1">
                <FiCpu className="h-3 w-3 text-green-400" />
                <span className="text-green-400 font-mono text-xs">CPU: 25%</span>
              </div>
              <div className="flex items-center space-x-1">
                <FiHardDrive className="h-3 w-3 text-yellow-400" />
                <span className="text-yellow-400 font-mono text-xs">MEM: 68%</span>
              </div>
              <div className="flex items-center space-x-1">
                <FiWifi className="h-3 w-3 text-cyan-400" />
                <span className="text-cyan-400 font-mono text-xs">NET: ONLINE</span>
              </div>
            </div>
            <div className="text-cyan-400/60 font-mono text-xs">
              Type 'help' for commands
            </div>
          </div>
        </div>

        {/* Quick Commands */}
        <div className="mt-6 bg-black/60 border border-cyan-400/30 rounded-xl p-4 backdrop-blur-xl">
          <h3 className="text-lg font-black text-cyan-400 font-mono mb-3">[QUICK COMMANDS]</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
            {['help', 'status', 'ps', 'netstat', 'df', 'uptime', 'whoami', 'date'].map((cmd) => (
              <button
                key={cmd}
                onClick={() => {
                  setCommand(cmd);
                  executeCommand(cmd);
                  setCommand('');
                }}
                className="px-3 py-2 bg-cyan-400/10 hover:bg-cyan-400/20 border border-cyan-400/30 rounded text-cyan-400 font-mono text-sm transition-colors duration-200"
              >
                {cmd}
              </button>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
