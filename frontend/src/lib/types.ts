export type AlertSeverity = "critical" | "advisory" | "test";

export type AlertItem = {
  id: string;
  title: string;
  region: string;
  issuedAt: string;
  severity: AlertSeverity;
  description: string;
  safetyInstructions: string[];
};

export type FwiRating = "critical" | "advisory" | "test" | "unknown";

export type FwiCurrentResponse = {
  region: string;
  fwi: number | null;
  rating: FwiRating;
  updatedAt: string;
};

