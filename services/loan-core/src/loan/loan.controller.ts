import { Controller, Post, Body, Get, Param, NotFoundException } from '@nestjs/common';
import { LoanSaga } from './loan.saga';

@Controller('loans')
export class LoanController {
  constructor(private readonly saga: LoanSaga) {}

  @Post('apply')
  async apply(@Body() dto: any) {
    return this.saga.execute(dto);
  }

  @Get('health')
  health() {
    return { status: 'ok', service: 'loan-core' };
  }

  // ==============================
  // GET STATUS BY APPLICATION ID
  // Returns status of a single loan application from in-memory store.
  // ==============================
  @Get('status/:applicationId')
  getStatus(@Param('applicationId') applicationId: string) {
    const record = this.saga.getApplicationStatus(applicationId);
    if (!record) {
      throw new NotFoundException(`Application ${applicationId} not found`);
    }
    return record;
  }

  // ==============================
  // LIST ALL LOAN APPLICATIONS
  // Returns all tracked loan applications from in-memory store.
  // ==============================
  @Get('list')
  listAll() {
    return this.saga.listAllApplications();
  }
}
