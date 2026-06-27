"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildKafkaProducerOptions = exports.buildKafkaClientOptions = void 0;
const microservices_1 = require("@nestjs/microservices");
const buildKafkaClientOptions = (config) => ({
    transport: microservices_1.Transport.KAFKA,
    options: {
        client: {
            clientId: config.get('KAFKA_CLIENT_ID', 'aeroledger'),
            brokers: config.get('KAFKA_BROKERS', 'localhost:9092').split(','),
        },
        consumer: {
            groupId: config.get('KAFKA_CONSUMER_GROUP', 'aeroledger-consumer'),
        },
    },
});
exports.buildKafkaClientOptions = buildKafkaClientOptions;
const buildKafkaProducerOptions = (config) => ({
    transport: microservices_1.Transport.KAFKA,
    options: {
        client: {
            clientId: config.get('KAFKA_CLIENT_ID', 'aeroledger-producer'),
            brokers: config.get('KAFKA_BROKERS', 'localhost:9092').split(','),
        },
        producer: {
            allowAutoTopicCreation: true,
        },
    },
});
exports.buildKafkaProducerOptions = buildKafkaProducerOptions;
//# sourceMappingURL=kafka.config.js.map