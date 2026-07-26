export type IndustryType = "Manufacturing" | "Logistics";

export type RequestStatus =
  | "New"
  | "Processing"
  | "Missing Info"
  | "Ready for Review"
  | "Approved"
  | "Completed";

export type Priority = "Low" | "Normal" | "High" | "Urgent";

export type RequestType =
  | "Purchase Order"
  | "Request for Quote"
  | "Delivery Confirmation"
  | "Document Request"
  | "Transport Booking"
  | "Proof of Delivery"
  | "General Request";

export interface ManufacturingExtractedData {
  customerCompanyName: string;
  contactPerson: string;
  productOrPartName: string;
  articleNumber: string;
  quantity: number | null;
  requestedDeliveryDate: string;
  technicalRequirements: string;
  attachedDocumentNames: string[];
  missingInformation: string[];
  urgencyLevel: Priority;
}

export interface LogisticsExtractedData {
  customerCompanyName: string;
  contactPerson: string;
  pickupAddress: string;
  deliveryAddress: string;
  pickupDateTime: string;
  deliveryDeadline: string;
  numberOfPallets: number | null;
  weight: string;
  dimensions: string;
  goodsDescription: string;
  specialRequirements: string;
  missingInformation: string[];
  urgencyLevel: Priority;
}

export interface CustomerReply {
  subject: string;
  body: string;
  tone: "Professional" | "Friendly" | "Urgent";
  requiresApproval: true;
}

export interface ProcessedRequest {
  id: string;
  industry: IndustryType;
  requestType: RequestType;
  originalMessage: string;
  extractedData: ManufacturingExtractedData | LogisticsExtractedData;
  missingFields: string[];
  suggestedInternalTask: string;
  suggestedCustomerReply: CustomerReply;
  confidenceScore: number;
  status: RequestStatus;
  processedAt: string;
}

export interface InboxRequest {
  id: string;
  customerName: string;
  industry: IndustryType;
  requestType: RequestType;
  status: RequestStatus;
  receivedAt: string;
  priority: Priority;
  assignedEmployee: string;
  summary: string;
}

export interface TaskCard {
  id: string;
  customerName: string;
  industry: IndustryType;
  requestType: RequestType;
  priority: Priority;
  status: RequestStatus;
  summary: string;
  missingFields: string[];
  assignee: string;
  dueLabel: string;
}

export interface DemoSample {
  id: string;
  label: string;
  industry: IndustryType;
  message: string;
  hint: string;
}

export interface ActivityItem {
  id: string;
  action: string;
  detail: string;
  time: string;
  type: "processed" | "approved" | "missing" | "created";
}
