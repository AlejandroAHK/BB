import type {
  IndustryType,
  LogisticsExtractedData,
  ManufacturingExtractedData,
  Priority,
  ProcessedRequest,
  RequestType,
} from "@/types";

type ExtractedData = ManufacturingExtractedData | LogisticsExtractedData;

const manufacturingLabels: Record<
  keyof Omit<ManufacturingExtractedData, "missingInformation" | "urgencyLevel">,
  string
> = {
  customerCompanyName: "Customer / company name",
  contactPerson: "Contact person",
  productOrPartName: "Product or part name",
  articleNumber: "Article number / SKU",
  quantity: "Quantity",
  requestedDeliveryDate: "Requested delivery date",
  technicalRequirements: "Technical requirements",
  attachedDocumentNames: "Attached document names",
};

const logisticsLabels: Record<
  keyof Omit<LogisticsExtractedData, "missingInformation" | "urgencyLevel">,
  string
> = {
  customerCompanyName: "Customer / company name",
  contactPerson: "Contact person",
  pickupAddress: "Pickup address",
  deliveryAddress: "Delivery address",
  pickupDateTime: "Pickup date and time",
  deliveryDeadline: "Delivery deadline",
  numberOfPallets: "Number of pallets",
  weight: "Weight",
  dimensions: "Dimensions",
  goodsDescription: "Goods description",
  specialRequirements: "Special requirements",
};

function valueAfterLabel(message: string, labels: string[]): string {
  for (const label of labels) {
    const escaped = label.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const match = message.match(
      new RegExp(`(?:^|\\n)\\s*${escaped}\\s*:\\s*(.+)`, "i"),
    );
    if (match?.[1]) return match[1].trim();
  }
  return "";
}

function firstNumber(value: string): number | null {
  const match = value.match(/\d[\d\s]*/);
  return match ? Number(match[0].replace(/\s/g, "")) : null;
}

function inferPriority(message: string): Priority {
  if (/urgent|asap|production critical|immediately/i.test(message)) return "Urgent";
  if (/this week|high priority|please confirm/i.test(message)) return "High";
  return "Normal";
}

function inferCompany(message: string): string {
  const explicit = valueAfterLabel(message, ["Company", "Customer"]);
  if (explicit) return explicit;

  const knownCompanies = [
    "Nordform Components AB",
    "Värmland Automation AB",
    "Svea Industrial Systems",
    "Bergström Process AB",
    "Nordic Steel Logistics AB",
    "Mälardalen Retail AB",
    "Scandic Machine Service AB",
  ];
  return knownCompanies.find((company) => message.includes(company)) ?? "";
}

function parseAttachments(message: string): string[] {
  const value = valueAfterLabel(message, ["Attachments", "Attached files"]);
  if (!value) return [];
  return value
    .split(/,\s*/)
    .map((item) => item.trim())
    .filter(Boolean);
}

export function classifyRequest(message: string): RequestType {
  if (/proof of delivery|\bPOD\b/i.test(message)) return "Proof of Delivery";
  if (/transport|shipment|pickup address|pallets/i.test(message))
    return "Transport Booking";
  if (/quotation|\bRFQ\b|request for quote/i.test(message))
    return "Request for Quote";
  if (/purchase order/i.test(message)) return "Purchase Order";
  if (/confirm delivery|delivery date still holds|expected delivery date/i.test(message))
    return "Delivery Confirmation";
  if (/document|drawing|certificate/i.test(message) && !/quantity/i.test(message))
    return "Document Request";
  if (/purchase order|\border\b|quantity/i.test(message)) return "Purchase Order";
  return "General Request";
}

export function extractManufacturingData(
  message: string,
): ManufacturingExtractedData {
  const quantityText = valueAfterLabel(message, ["Quantity", "Qty"]);
  const data: ManufacturingExtractedData = {
    customerCompanyName: inferCompany(message),
    contactPerson: valueAfterLabel(message, ["Contact", "Contact person"]),
    productOrPartName: valueAfterLabel(message, ["Product", "Part", "Item"]),
    articleNumber: valueAfterLabel(message, [
      "Article number",
      "Article no",
      "SKU",
    ]),
    quantity: firstNumber(quantityText),
    requestedDeliveryDate: valueAfterLabel(message, [
      "Delivery date",
      "Requested delivery date",
    ]),
    technicalRequirements: valueAfterLabel(message, [
      "Technical requirements",
      "Requirements",
      "Specification",
    ]),
    attachedDocumentNames: parseAttachments(message),
    missingInformation: [],
    urgencyLevel: inferPriority(message),
  };

  data.missingInformation = detectMissingFields(data, "Manufacturing");
  return data;
}

export function extractLogisticsData(message: string): LogisticsExtractedData {
  const palletText = valueAfterLabel(message, [
    "Pallets",
    "Number of pallets",
  ]);
  const data: LogisticsExtractedData = {
    customerCompanyName: inferCompany(message),
    contactPerson: valueAfterLabel(message, ["Contact", "Contact person"]),
    pickupAddress: valueAfterLabel(message, ["Pickup address", "From"]),
    deliveryAddress: valueAfterLabel(message, ["Delivery address", "To"]),
    pickupDateTime: valueAfterLabel(message, [
      "Pickup date/time",
      "Pickup time",
      "Pickup date",
    ]),
    deliveryDeadline: valueAfterLabel(message, [
      "Delivery deadline",
      "Deliver by",
    ]),
    numberOfPallets: firstNumber(palletText),
    weight: valueAfterLabel(message, ["Weight", "Total weight"]),
    dimensions: valueAfterLabel(message, ["Dimensions", "Size"]),
    goodsDescription: valueAfterLabel(message, [
      "Goods",
      "Goods description",
      "Cargo",
    ]),
    specialRequirements: valueAfterLabel(message, [
      "Special requirements",
      "Requirements",
    ]),
    missingInformation: [],
    urgencyLevel: inferPriority(message),
  };

  if (/time not confirmed|time unknown|time to follow/i.test(data.pickupDateTime)) {
    data.pickupDateTime = "";
  }
  data.missingInformation = detectMissingFields(data, "Logistics");
  if (/delivery contact (?:will follow|missing|to follow)/i.test(message)) {
    data.missingInformation.push("Delivery contact person and phone number");
  }
  return data;
}

export function detectMissingFields(
  data: ExtractedData,
  industry: IndustryType,
): string[] {
  const labels =
    industry === "Manufacturing" ? manufacturingLabels : logisticsLabels;
  const optionalFields =
    industry === "Manufacturing"
      ? new Set(["technicalRequirements", "attachedDocumentNames"])
      : new Set(["dimensions", "specialRequirements"]);

  return Object.entries(labels)
    .filter(([key]) => !optionalFields.has(key))
    .filter(([key]) => {
      const value = data[key as keyof ExtractedData];
      if (Array.isArray(value)) return value.length === 0;
      return value === "" || value === null || value === undefined;
    })
    .map(([key, label]) => {
      if (key === "pickupDateTime") return "Confirmed pickup date and time";
      return label;
    });
}

function customerName(data: ExtractedData): string {
  return data.customerCompanyName || "the customer";
}

export function generateCustomerReply(
  data: ExtractedData,
  requestType: RequestType,
  missingFields: string[],
): ProcessedRequest["suggestedCustomerReply"] {
  const contact = data.contactPerson?.split(" ")[0] || "there";
  const isUrgent = data.urgencyLevel === "Urgent";

  if (missingFields.length > 0) {
    const list = missingFields.map((field) => `• ${field}`).join("\n");
    return {
      subject: `Information needed to process your ${requestType.toLowerCase()}`,
      body: `Hi ${contact},\n\nThank you for your request. We have reviewed the information and are ready to continue, but we need the following details:\n\n${list}\n\nPlease reply with the missing information and we will process the request right away.\n\nKind regards,\nOrder Desk`,
      tone: isUrgent ? "Urgent" : "Professional",
      requiresApproval: true,
    };
  }

  return {
    subject: `${requestType} received – ${customerName(data)}`,
    body: `Hi ${contact},\n\nThank you for your request. We have registered the details and prepared it for internal review. A member of our team will confirm the next step shortly.\n\nNo message will be sent until a member of our team has reviewed and approved it.\n\nKind regards,\nOrder Desk`,
    tone: isUrgent ? "Urgent" : "Professional",
    requiresApproval: true,
  };
}

export function calculateConfidenceScore(
  data: ExtractedData,
  missingFields: string[],
): number {
  const entries = Object.entries(data).filter(
    ([key]) => !["missingInformation", "urgencyLevel"].includes(key),
  );
  const populated = entries.filter(([, value]) =>
    Array.isArray(value) ? value.length > 0 : value !== "" && value !== null,
  ).length;
  const completeness = populated / entries.length;
  const penalty = Math.min(missingFields.length * 0.035, 0.18);
  return Math.max(0.64, Math.min(0.98, completeness * 0.32 + 0.68 - penalty));
}

export async function processRequest(
  industry: IndustryType,
  message: string,
): Promise<ProcessedRequest> {
  const requestType = classifyRequest(message);
  const extractedData =
    industry === "Manufacturing"
      ? extractManufacturingData(message)
      : extractLogisticsData(message);
  const missingFields = extractedData.missingInformation;

  return {
    id: `REQ-DEMO-${Date.now().toString().slice(-5)}`,
    industry,
    requestType,
    originalMessage: message,
    extractedData,
    missingFields,
    suggestedInternalTask:
      missingFields.length > 0
        ? `Contact ${customerName(extractedData)} and collect ${missingFields.length} missing ${missingFields.length === 1 ? "field" : "fields"} before continuing.`
        : `Review the extracted ${requestType.toLowerCase()} details and approve the prepared customer response.`,
    suggestedCustomerReply: generateCustomerReply(
      extractedData,
      requestType,
      missingFields,
    ),
    confidenceScore: calculateConfidenceScore(extractedData, missingFields),
    status: missingFields.length > 0 ? "Missing Info" : "Ready for Review",
    processedAt: new Date().toISOString(),
  };
}
