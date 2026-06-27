"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var WalletsKafkaController_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.WalletsKafkaController = void 0;
const common_1 = require("@nestjs/common");
const microservices_1 = require("@nestjs/microservices");
const enums_1 = require("../common/enums");
const wallets_service_1 = require("./wallets.service");
let WalletsKafkaController = WalletsKafkaController_1 = class WalletsKafkaController {
    constructor(walletsService) {
        this.walletsService = walletsService;
        this.logger = new common_1.Logger(WalletsKafkaController_1.name);
    }
    async handleTransactionCreated(event) {
        this.logger.log(`Received ${enums_1.KafkaTopic.TransactionCreated}: ${event.transactionId}`);
        await this.walletsService.applyTransactionEvent(event);
    }
};
exports.WalletsKafkaController = WalletsKafkaController;
__decorate([
    (0, microservices_1.EventPattern)(enums_1.KafkaTopic.TransactionCreated),
    __param(0, (0, microservices_1.Payload)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], WalletsKafkaController.prototype, "handleTransactionCreated", null);
exports.WalletsKafkaController = WalletsKafkaController = WalletsKafkaController_1 = __decorate([
    (0, common_1.Controller)(),
    __metadata("design:paramtypes", [wallets_service_1.WalletsService])
], WalletsKafkaController);
//# sourceMappingURL=wallets-kafka.controller.js.map