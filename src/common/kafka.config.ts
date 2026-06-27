import { Transport, KafkaOptions } from '@nestjs/microservices';
import { ConfigService } from '@nestjs/config';

export const buildKafkaClientOptions = (config: ConfigService): KafkaOptions => ({
  transport: Transport.KAFKA,
  options: {
    client: {
      clientId: config.get<string>('KAFKA_CLIENT_ID', 'aeroledger'),
      brokers: config.get<string>('KAFKA_BROKERS', 'localhost:9092').split(','),
    },
    consumer: {
      groupId: config.get<string>('KAFKA_CONSUMER_GROUP', 'aeroledger-consumer'),
    },
  },
});

export const buildKafkaProducerOptions = (config: ConfigService): KafkaOptions => ({
  transport: Transport.KAFKA,
  options: {
    client: {
      clientId: config.get<string>('KAFKA_CLIENT_ID', 'aeroledger-producer'),
      brokers: config.get<string>('KAFKA_BROKERS', 'localhost:9092').split(','),
    },
    producer: {
      allowAutoTopicCreation: true,
    },
  },
});
