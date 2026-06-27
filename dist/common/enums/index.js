"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.KafkaTopic = exports.UserRole = exports.TransactionStatus = exports.KycStatus = void 0;
var KycStatus;
(function (KycStatus) {
    KycStatus["PENDING"] = "PENDING";
    KycStatus["APPROVED"] = "APPROVED";
    KycStatus["REJECTED"] = "REJECTED";
})(KycStatus || (exports.KycStatus = KycStatus = {}));
var TransactionStatus;
(function (TransactionStatus) {
    TransactionStatus["PENDING"] = "PENDING";
    TransactionStatus["PROCESSING"] = "PROCESSING";
    TransactionStatus["COMPLETED"] = "COMPLETED";
    TransactionStatus["FAILED"] = "FAILED";
    TransactionStatus["REVERSED"] = "REVERSED";
})(TransactionStatus || (exports.TransactionStatus = TransactionStatus = {}));
var UserRole;
(function (UserRole) {
    UserRole["Trader"] = "Trader";
    UserRole["ComplianceAdmin"] = "Compliance_Admin";
    UserRole["SystemAdmin"] = "System_Admin";
})(UserRole || (exports.UserRole = UserRole = {}));
var KafkaTopic;
(function (KafkaTopic) {
    KafkaTopic["TransactionCreated"] = "transaction.created";
})(KafkaTopic || (exports.KafkaTopic = KafkaTopic = {}));
//# sourceMappingURL=index.js.map