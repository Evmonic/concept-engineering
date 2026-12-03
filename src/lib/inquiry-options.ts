export const serviceOptions = [
  "Diagnostics",
  "Repair",
  "Maintenance",
  "Consulting",
  "Training",
  "Technical advisory",
  "Cybersecurity",
  "Not sure",
] as const;

export const equipmentTypes = [
  "Medical device",
  "Electronic board",
  "General electronics",
  "Other",
] as const;

export const urgencyLevels = [
  "Routine",
  "Soon",
  "Urgent (equipment is down)",
] as const;

export const contactMethods = ["Email", "Phone"] as const;
