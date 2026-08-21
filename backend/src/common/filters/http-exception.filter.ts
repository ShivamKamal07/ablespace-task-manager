import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import { Response } from 'express';

/**
 * Normalizes every thrown error into the same JSON shape so the frontend
 * never has to branch on which layer produced the error.
 */
@Catch()
export class HttpExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger('ExceptionFilter');

  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();

    const isHttpException = exception instanceof HttpException;
    const status = isHttpException
      ? exception.getStatus()
      : HttpStatus.INTERNAL_SERVER_ERROR;

    const exceptionResponse = isHttpException ? exception.getResponse() : null;
    const message =
      exceptionResponse && typeof exceptionResponse === 'object' && 'message' in exceptionResponse
        ? (exceptionResponse as { message: string | string[] }).message
        : isHttpException
          ? exception.message
          : 'Internal server error';

    // Anything that ISN'T a deliberate HttpException (NotFoundException, etc.)
    // is a bug or an infra problem — log the full stack trace to the terminal
    // running `npm run start:dev` so it's actually debuggable, instead of only
    // ever showing the generic message to the browser.
    if (!isHttpException) {
      this.logger.error(
        `Unhandled exception on ${ctx.getRequest().method} ${ctx.getRequest().url}`,
        exception instanceof Error ? exception.stack : String(exception),
      );
    }

    response.status(status).json({
      statusCode: status,
      message,
      path: ctx.getRequest().url,
      timestamp: new Date().toISOString(),
    });
  }
}

