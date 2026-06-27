export declare enum KycStatus {
    PENDING = "PENDING",
    APPROVED = "APPROVED",
    REJECTED = "REJECTED"
}
export declare enum TransactionStatus {
    PENDING = "PENDING",
    PROCESSING = "PROCESSING",
    COMPLETED = "COMPLETED",
    FAILED = "FAILED",
    REVERSED = "REVERSED"
}
export declare enum UserRole {
    Trader = "Trader",
    ComplianceAdmin = "Compliance_Admin",
    SystemAdmin = "System_Admin"
}
export declare enum KafkaTopic {
    TransactionCreated = "transaction.created"
}
