import type { Env } from '../index';

export interface QueueMessage {
  type: string;
  data: unknown;
  timestamp: number;
}

export default {
  async queue(batch: MessageBatch<QueueMessage>, env: Env): Promise<void> {
    for (const message of batch.messages) {
      try {
        console.log(JSON.stringify({
          level: 'info',
          message: 'Processing queue message',
          messageId: message.id,
          type: message.body.type,
          timestamp: new Date().toISOString()
        }));

        // Process different message types
        switch (message.body.type) {
          case 'process_task':
            await processTask(message.body.data, env);
            break;
          default:
            console.warn(`Unknown message type: ${message.body.type}`);
        }

        // Acknowledge the message
        message.ack();
      } catch (error) {
        console.error(JSON.stringify({
          level: 'error',
          message: 'Failed to process queue message',
          messageId: message.id,
          error: error instanceof Error ? error.message : 'Unknown error',
          timestamp: new Date().toISOString()
        }));

        // Retry the message
        message.retry();
      }
    }
  }
};

async function processTask(data: unknown, env: Env): Promise<void> {
  // Implement your task processing logic here
  console.log('Processing task:', data);

  // Example: Store result in KV
  await env.CACHE.put(`task_result_${Date.now()}`, JSON.stringify({
    processed: true,
    data,
    timestamp: Date.now()
  }));
}
