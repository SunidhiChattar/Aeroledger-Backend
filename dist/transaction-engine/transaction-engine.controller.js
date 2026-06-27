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
Object.defineProperty(exports, "__esModule", { value: true });
exports.TransactionEngineController = void 0;
const common_1 = require("@nestjs/common");
const passport_1 = require("@nestjs/passport");
const transaction_engine_service_1 = require("./transaction-engine.service");
const create_transaction_dto_1 = require("./dto/create-transaction.dto");
const roles_decorator_1 = require("../auth/decorators/roles.decorator");
const roles_guard_1 = require("../auth/guards/roles.guard");
const enums_1 = require("../common/enums");
const current_user_decorator_1 = require("../auth/decorators/current-user.decorator");
let TransactionEngineController = class TransactionEngineController {
    constructor(transactionEngine) {
        this.transactionEngine = transactionEngine;
    }
    list(user) {
        if (user.role === enums_1.UserRole.ComplianceAdmin || user.role === enums_1.UserRole.SystemAdmin) {
            return this.transactionEngine.findAll();
        }
        return this.transactionEngine.findByUserId(user.sub);
    }
    create(dto, user) {
        return this.transactionEngine.createTransaction(dto, user.sub);
    }
};
exports.TransactionEngineController = TransactionEngineController;
__decorate([
    (0, common_1.Get)(),
    (0, roles_decorator_1.Roles)(enums_1.UserRole.Trader, enums_1.UserRole.ComplianceAdmin, enums_1.UserRole.SystemAdmin),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], TransactionEngineController.prototype, "list", null);
__decorate([
    (0, common_1.Post)(),
    (0, roles_decorator_1.Roles)(enums_1.UserRole.Trader, enums_1.UserRole.SystemAdmin),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_transaction_dto_1.CreateTransactionDto, Object]),
    __metadata("design:returntype", void 0)
], TransactionEngineController.prototype, "create", null);
exports.TransactionEngineController = TransactionEngineController = __decorate([
    (0, common_1.Controller)('transactions'),
    (0, common_1.UseGuards)((0, passport_1.AuthGuard)('jwt'), roles_guard_1.RolesGuard),
    __metadata("design:paramtypes", [transaction_engine_service_1.TransactionEngineService])
], TransactionEngineController);
//# sourceMappingURL=transaction-engine.controller.js.map