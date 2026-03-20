import { Controller, Get } from '@nestjs/common';

@Controller('health')
export class HealthController {
  @Get()
  check() {
    return {
      ok: true,
      service: 'logist-kg-backend',
      timestamp: new Date().toISOString(),
    };
  }
}