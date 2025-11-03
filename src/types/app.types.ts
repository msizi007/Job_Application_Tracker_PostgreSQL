export type ApplicationStatus = "Pending" | "Rejected" | "Offered";

export interface Application {
  id: number;
  title: string;
  companyName: string;
  status: ApplicationStatus;
  dateApplied: Date;
}

export type addType = Omit<Application, "id" | "dateApplied">;

export type updateType = Pick<Application, "status">;
