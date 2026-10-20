import { Injectable } from '@nestjs/common';
import * as os from 'node:os';

type CpuSnapshot = { idle: number; total: number };

@Injectable()
export class SystemService {
  async getMetrics() {
    const [before, memory] = [this.cpuSnapshot(), this.memorySnapshot()];
    await new Promise((resolve) => setTimeout(resolve, 100));
    const cpu = this.cpuUsage(before, this.cpuSnapshot());

    return {
      cpu,
      memory: memory.percent,
      memoryUsed: memory.used,
      memoryTotal: memory.total,
      updatedAt: new Date().toISOString(),
    };
  }

  private cpuSnapshot(): CpuSnapshot {
    return os.cpus().reduce(
      (snapshot, cpu) => {
        const times = cpu.times;
        snapshot.idle += times.idle;
        snapshot.total += Object.values(times).reduce(
          (sum, time) => sum + time,
          0,
        );
        return snapshot;
      },
      { idle: 0, total: 0 },
    );
  }

  private cpuUsage(before: CpuSnapshot, after: CpuSnapshot) {
    const total = after.total - before.total;
    const idle = after.idle - before.idle;
    return total > 0 ? Math.round((1 - idle / total) * 100) : 0;
  }

  private memorySnapshot() {
    const total = os.totalmem();
    const free = os.freemem();
    const used = total - free;
    return {
      percent: Math.round((used / total) * 100),
      used: Math.round(used / 1024 / 1024),
      total: Math.round(total / 1024 / 1024),
    };
  }
}
