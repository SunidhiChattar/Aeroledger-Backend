import { KafkaOptions } from '@nestjs/microservices';
import { ConfigService } from '@nestjs/config';
export declare const buildKafkaClientOptions: (config: ConfigService) => KafkaOptions;
export declare const buildKafkaProducerOptions: (config: ConfigService) => KafkaOptions;
