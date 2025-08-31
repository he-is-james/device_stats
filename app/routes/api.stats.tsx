import type { Route } from "./+types/api.stats";
import si from 'systeminformation';

export async function loader({}: Route.LoaderArgs) {
  try {
    // Get CPU information
    const cpuInfo = await si.cpu();
    const cpuLoad = await si.currentLoad();
    
    // Get memory information
    const memInfo = await si.mem();
    
    // Get disk information
    const fsSize = await si.fsSize();
    const diskInfo = fsSize[0] || { size: 0, used: 0, available: 0 };

    const systemStats = {
      cpu: {
        load: Math.round(cpuLoad.currentLoad),
        cores: cpuInfo.cores,
        model: cpuInfo.manufacturer + ' ' + cpuInfo.brand
      },
      memory: {
        total: memInfo.total,
        used: memInfo.active,
        available: memInfo.available,
        percentage: Math.round((memInfo.active / memInfo.total) * 100)
      },
      disk: {
        total: diskInfo.size,
        used: diskInfo.used,
        free: diskInfo.available,
        percentage: Math.round((diskInfo.used / diskInfo.size) * 100)
      }
    };

    return systemStats;
  } catch (error) {
    console.error('Error fetching system stats:', error);
    throw new Error('Failed to fetch system statistics');
  }
}
