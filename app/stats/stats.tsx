import { useState, useEffect } from 'react';

interface SystemStats {
    cpu: {
        load: number;
        cores: number;
        model: string;
    };
    memory: {
        total: number;
        used: number;
        available: number;
        percentage: number;
    };
    disk: {
        total: number;
        used: number;
        free: number;
        percentage: number;
    };
}

export function Stats() {
    const [stats, setStats] = useState<SystemStats | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const formatBytes = (bytes: number): string => {
        if (bytes === 0) return '0 Bytes';
        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    };

    const getSystemStats = async () => {
        try {
            setError(null);
            const response = await fetch('/api/stats');
            
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            
            const systemStats = await response.json();
            setStats(systemStats);
            setLoading(false);
        } catch (error) {
            console.error('Error fetching system stats:', error);
            setError(error instanceof Error ? error.message : 'Failed to fetch system statistics');
            setLoading(false);
        }
    };

    useEffect(() => {
        getSystemStats();
        
        // Update stats every 60 seconds
        const interval = setInterval(getSystemStats, 60000);
        
        return () => clearInterval(interval);
    }, []);

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <div className="text-xl">Loading system information...</div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <div className="text-center">
                    <div className="text-xl text-red-600 mb-4">Failed to load system information</div>
                    <div className="text-sm text-gray-600 mb-4">{error}</div>
                    <button 
                        onClick={getSystemStats}
                        className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
                    >
                        Retry
                    </button>
                </div>
            </div>
        );
    }

    if (!stats) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <div className="text-xl text-red-600">No system data available</div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-100 p-6">
            <div className="max-w-6xl mx-auto">
                <h1 className="text-3xl font-bold text-gray-800 mb-8">System Statistics</h1>
                
                {/* System Overview Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* CPU Usage */}
                    <div className="bg-white rounded-lg shadow-lg p-6">
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="text-lg font-semibold text-gray-700">CPU Usage</h2>
                            <div className="text-2xl font-bold text-blue-600">{stats.cpu.load}%</div>
                        </div>
                        <div className="mb-4">
                            <div className="w-full bg-gray-200 rounded-full h-3">
                                <div 
                                    className="bg-blue-600 h-3 rounded-full transition-all duration-300"
                                    style={{ width: `${Math.min(stats.cpu.load, 100)}%` }}
                                ></div>
                            </div>
                        </div>
                        <div className="text-sm text-gray-600">
                            <p>Model: {stats.cpu.model}</p>
                            <p>Cores: {stats.cpu.cores}</p>
                        </div>
                    </div>

                    {/* Memory Usage */}
                    <div className="bg-white rounded-lg shadow-lg p-6">
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="text-lg font-semibold text-gray-700">Memory Usage</h2>
                            <div className="text-2xl font-bold text-green-600">{stats.memory.percentage}%</div>
                        </div>
                        <div className="mb-4">
                            <div className="w-full bg-gray-200 rounded-full h-3">
                                <div 
                                    className="bg-green-600 h-3 rounded-full transition-all duration-300"
                                    style={{ width: `${stats.memory.percentage}%` }}
                                ></div>
                            </div>
                        </div>
                        <div className="text-sm text-gray-600">
                            <p>Used: {formatBytes(stats.memory.used)}</p>
                            <p>Available: {formatBytes(stats.memory.available)}</p>
                            <p>Total: {formatBytes(stats.memory.total)}</p>
                        </div>
                    </div>

                    {/* Disk Usage */}
                    <div className="bg-white rounded-lg shadow-lg p-6">
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="text-lg font-semibold text-gray-700">Disk Usage</h2>
                            <div className="text-2xl font-bold text-purple-600">{stats.disk.percentage}%</div>
                        </div>
                        <div className="mb-4">
                            <div className="w-full bg-gray-200 rounded-full h-3">
                                <div 
                                    className="bg-purple-600 h-3 rounded-full transition-all duration-300"
                                    style={{ width: `${stats.disk.percentage}%` }}
                                ></div>
                            </div>
                        </div>
                        <div className="text-sm text-gray-600">
                            <p>Used: {formatBytes(stats.disk.used)}</p>
                            <p>Free: {formatBytes(stats.disk.free)}</p>
                            <p>Total: {formatBytes(stats.disk.total)}</p>
                        </div>
                    </div>
                </div>

                <div className="mt-8 text-center text-sm text-gray-500">
                    <p>Data updates every 60 seconds</p>
                    <p className="mt-2">System overview from your Raspberry Pi</p>
                </div>
            </div>
        </div>
    );
}