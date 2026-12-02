export type User = {
  id: string;
  name: string;
  email: string;
};

export type JwtPayload = {
  userId?: string;
  email?: string;
  name?: string;
  iat?: number;
  exp?: number;
};

export type AuthSuccess = {
  success: true;
  message: string;
  token: string;
  user: User;
};

export type ProfileResponse = {
  success: true;
  user: User;
};

export type Severity = "low" | "medium" | "high" | "critical";
export type IncidentStatus = "reported" | "in-progress" | "resolved" | "closed";

export type Incident = {
  _id: string;
  title: string;
  description: string;
  location: string;
  severity: Severity;
  status: IncidentStatus;
  reportedBy: string;
  reporterName: string;
  createdAt: string;
  updatedAt: string;
};

export type IncidentInput = {
  title: string;
  description: string;
  location: string;
  severity?: Severity;
};

export type IncidentUpdate = Partial<
  Pick<Incident, "title" | "description" | "location" | "severity" | "status">
>;

export type IncidentListResponse = {
  success: true;
  count: number;
  incidents: Incident[];
};

export type IncidentResponse = {
  success: true;
  message: string;
  incident: Incident;
};

export type MessageResponse = {
  success: true;
  message: string;
};
