import type {
  ActivityItem,
  DemoSample,
  InboxRequest,
  TaskCard,
} from "@/types";

export const demoSamples: DemoSample[] = [
  {
    id: "mfg-order-250",
    label: "Order: 250 metal components",
    industry: "Manufacturing",
    hint: "Complete order with drawing attached",
    message: `Subject: Purchase order – 250 mounting brackets

Hello,

Company: Nordform Components AB
Contact: Elin Berg
Product: CNC-machined stainless steel mounting bracket
Article number: NF-4408
Quantity: 250 pcs
Delivery date: 18 August 2026
Technical requirements: AISI 304, brushed finish, tolerance ±0.1 mm
Attachments: NF-4408-rev-C.pdf, PO-7842.pdf

Please confirm the order and expected delivery date.

Kind regards,
Elin Berg`,
  },
  {
    id: "mfg-rfq",
    label: "RFQ: custom machine parts",
    industry: "Manufacturing",
    hint: "Needs a delivery date before quoting",
    message: `Subject: RFQ for custom machine guards

Hi,

Company: Värmland Automation AB
Contact: Johan Nyström
Product: Custom powder-coated machine guards
Article number: VA-GUARD-12
Quantity: 18 pcs
Technical requirements: 2 mm steel, RAL 5011, manufacture according to attached drawing
Attachments: guard-assembly-v2.dwg

Could you send us a quotation this week?

Best,
Johan`,
  },
  {
    id: "mfg-missing-sku",
    label: "Supplier document: missing SKU",
    industry: "Manufacturing",
    hint: "Article number is missing",
    message: `Subject: Updated supplier order

Company: Svea Industrial Systems
Contact: Karin Holm
Product: Zinc-plated spacer sleeves
Quantity: 600 pcs
Delivery date: 2 September 2026
Technical requirements: Length 45 mm, inner diameter 12 mm
Attachments: sleeve-specification.pdf

Please register this order. We could not find the article number in our system.`,
  },
  {
    id: "mfg-delivery",
    label: "Delivery date confirmation",
    industry: "Manufacturing",
    hint: "Simple confirmation workflow",
    message: `Subject: Can you confirm delivery for order 7714?

Company: Bergström Process AB
Contact: Sofia Lind
Product: Conveyor guide rails
Article number: BP-7714-GR
Quantity: 72 pcs
Delivery date: 11 August 2026

Please confirm that the planned delivery date still holds.`,
  },
  {
    id: "log-transport",
    label: "Transport: Karlskoga → Stockholm",
    industry: "Logistics",
    hint: "Delivery contact is missing",
    message: `Subject: Transport booking Karlskoga to Stockholm

Company: Nordic Steel Logistics AB
Contact: Marcus Ek
Pickup address: Industrivägen 14, 691 50 Karlskoga
Delivery address: Terminalvägen 6, 163 53 Spånga, Stockholm
Pickup date/time: 28 July 2026, 09:00–11:00
Delivery deadline: 29 July 2026, before 14:00
Pallets: 4
Weight: 850 kg
Dimensions: 120 × 80 × 110 cm per pallet
Goods: Machined steel components, non-hazardous
Special requirements: Tail lift required

Please book the transport. The delivery contact will follow.`,
  },
  {
    id: "log-pod",
    label: "Proof of delivery request",
    industry: "Logistics",
    hint: "Document request ready to review",
    message: `Subject: POD request – shipment NSL-29518

Company: Mälardalen Retail AB
Contact: Anna Fors
Pickup address: Örebro distribution centre
Delivery address: Kungens Kurva store, Stockholm
Goods: Retail display equipment

Could you send the signed proof of delivery for shipment NSL-29518?`,
  },
  {
    id: "log-urgent",
    label: "Urgent shipment: missing pickup time",
    industry: "Logistics",
    hint: "Urgent request with a critical gap",
    message: `Subject: URGENT transport needed tomorrow

Company: Scandic Machine Service AB
Contact: Erik Lund
Pickup address: Verkstadsgatan 8, Västerås
Delivery address: Volvo site, Torslanda, Gothenburg
Pickup date/time: Tomorrow, time not confirmed
Delivery deadline: 27 July 2026, 08:00
Pallets: 2
Weight: 420 kg
Goods: Replacement machine shafts
Special requirements: Direct transport, no transshipment

This is production critical. Please confirm ASAP.`,
  },
];

export const inboxRequests: InboxRequest[] = [
  {
    id: "REQ-1048",
    customerName: "Nordform Components",
    industry: "Manufacturing",
    requestType: "Purchase Order",
    status: "Ready for Review",
    receivedAt: "Today, 10:42",
    priority: "High",
    assignedEmployee: "Sara L.",
    summary: "Order for 250 stainless mounting brackets",
  },
  {
    id: "REQ-1047",
    customerName: "Scandic Machine Service",
    industry: "Logistics",
    requestType: "Transport Booking",
    status: "Missing Info",
    receivedAt: "Today, 10:18",
    priority: "Urgent",
    assignedEmployee: "Marcus N.",
    summary: "Production-critical direct transport to Gothenburg",
  },
  {
    id: "REQ-1046",
    customerName: "Mälardalen Retail",
    industry: "Logistics",
    requestType: "Proof of Delivery",
    status: "Approved",
    receivedAt: "Today, 09:51",
    priority: "Normal",
    assignedEmployee: "Emma J.",
    summary: "Signed POD requested for shipment NSL-29518",
  },
  {
    id: "REQ-1045",
    customerName: "Värmland Automation",
    industry: "Manufacturing",
    requestType: "Request for Quote",
    status: "Missing Info",
    receivedAt: "Today, 09:34",
    priority: "Normal",
    assignedEmployee: "Sara L.",
    summary: "Quotation for 18 custom machine guards",
  },
  {
    id: "REQ-1044",
    customerName: "Bergström Process",
    industry: "Manufacturing",
    requestType: "Delivery Confirmation",
    status: "Completed",
    receivedAt: "Today, 08:46",
    priority: "Normal",
    assignedEmployee: "Jonas P.",
    summary: "Confirmation for conveyor guide rail delivery",
  },
  {
    id: "REQ-1043",
    customerName: "Nordic Steel Logistics",
    industry: "Logistics",
    requestType: "Transport Booking",
    status: "Processing",
    receivedAt: "Today, 08:21",
    priority: "High",
    assignedEmployee: "Marcus N.",
    summary: "Four pallets from Karlskoga to Stockholm",
  },
  {
    id: "REQ-1042",
    customerName: "Svea Industrial Systems",
    industry: "Manufacturing",
    requestType: "Purchase Order",
    status: "New",
    receivedAt: "Yesterday, 16:38",
    priority: "Low",
    assignedEmployee: "Unassigned",
    summary: "Order for zinc-plated spacer sleeves",
  },
];

export const taskCards: TaskCard[] = [
  {
    id: "TASK-221",
    customerName: "Svea Industrial Systems",
    industry: "Manufacturing",
    requestType: "Purchase Order",
    priority: "Low",
    status: "New",
    summary: "Register order for 600 spacer sleeves",
    missingFields: [],
    assignee: "Unassigned",
    dueLabel: "Due today",
  },
  {
    id: "TASK-222",
    customerName: "Scandic Machine Service",
    industry: "Logistics",
    requestType: "Transport Booking",
    priority: "Urgent",
    status: "Missing Info",
    summary: "Arrange direct transport to Gothenburg",
    missingFields: ["Confirmed pickup time"],
    assignee: "Marcus N.",
    dueLabel: "Due in 30 min",
  },
  {
    id: "TASK-223",
    customerName: "Värmland Automation",
    industry: "Manufacturing",
    requestType: "Request for Quote",
    priority: "Normal",
    status: "Missing Info",
    summary: "Prepare quote for custom machine guards",
    missingFields: ["Requested delivery date"],
    assignee: "Sara L.",
    dueLabel: "Due today",
  },
  {
    id: "TASK-224",
    customerName: "Nordform Components",
    industry: "Manufacturing",
    requestType: "Purchase Order",
    priority: "High",
    status: "Ready for Review",
    summary: "Review extracted order and proposed confirmation",
    missingFields: [],
    assignee: "Sara L.",
    dueLabel: "Due in 1 hr",
  },
  {
    id: "TASK-225",
    customerName: "Nordic Steel Logistics",
    industry: "Logistics",
    requestType: "Transport Booking",
    priority: "High",
    status: "Ready for Review",
    summary: "Review Karlskoga–Stockholm transport booking",
    missingFields: [],
    assignee: "Marcus N.",
    dueLabel: "Due in 2 hrs",
  },
  {
    id: "TASK-226",
    customerName: "Mälardalen Retail",
    industry: "Logistics",
    requestType: "Proof of Delivery",
    priority: "Normal",
    status: "Approved",
    summary: "Send signed POD for shipment NSL-29518",
    missingFields: [],
    assignee: "Emma J.",
    dueLabel: "Approved 12 min ago",
  },
  {
    id: "TASK-227",
    customerName: "Bergström Process",
    industry: "Manufacturing",
    requestType: "Delivery Confirmation",
    priority: "Normal",
    status: "Completed",
    summary: "Confirm delivery for order 7714",
    missingFields: [],
    assignee: "Jonas P.",
    dueLabel: "Completed at 09:12",
  },
];

export const recentActivity: ActivityItem[] = [
  {
    id: "A-1",
    action: "Request processed",
    detail: "AI extracted 9 fields from Nordform Components order",
    time: "4 min ago",
    type: "processed",
  },
  {
    id: "A-2",
    action: "Reply approved",
    detail: "Emma approved POD reply for Mälardalen Retail",
    time: "12 min ago",
    type: "approved",
  },
  {
    id: "A-3",
    action: "Missing information detected",
    detail: "Pickup time required for urgent Gothenburg shipment",
    time: "24 min ago",
    type: "missing",
  },
  {
    id: "A-4",
    action: "Task created",
    detail: "Quotation task assigned to Sara L.",
    time: "41 min ago",
    type: "created",
  },
];

export const dashboardStats = {
  incoming: 24,
  pending: 7,
  processed: 17,
  missing: 3,
  hoursSaved: 6.8,
};
