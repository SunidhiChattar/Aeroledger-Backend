export enum KycStatus {
  PENDING = 'PENDING',
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED',
}

export enum TransactionStatus {
  PENDING = 'PENDING',
  PROCESSING = 'PROCESSING',
  COMPLETED = 'COMPLETED',
  FAILED = 'FAILED',
  REVERSED = 'REVERSED',
}

export enum UserRole {
  Trader = 'Trader',
  ComplianceAdmin = 'Compliance_Admin',
  SystemAdmin = 'System_Admin',
}

export enum KafkaTopic {
  TransactionCreated = 'transaction.created',
}
