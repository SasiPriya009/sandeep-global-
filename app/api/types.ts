export type PreviewDataState = "data" | "loading" | "empty" | "error";
export type OrderStatus = "Paid" | "Pending" | "Refunded";
export type ServiceStatus = "Active" | "Paused";
export type UserRole = "Admin" | "Manager" | "Support";
export type UserStatus = "Active" | "Invited" | "Suspended";

export interface Order {
  id: string;
  customer: string;
  email: string;
  amount: number;
  status: OrderStatus;
  date: string;
}

export interface Service {
  id: string;
  name: string;
  category: string;
  price: number;
  status: ServiceStatus;
  description: string;
  image: string;
}

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  status: UserStatus;
  avatar: string;
  joined: string;
}

export interface ActivityItem {
  id: string;
  title: string;
  detail: string;
  time: string;
  tone: "success" | "warning" | "info";
}

export interface ApiClient {
  listOrders(): Promise<Order[]>;
  cancelOrder(id: string): Promise<Order>;
  listServices(): Promise<Service[]>;
  createService(input: Omit<Service, "id">): Promise<Service>;
  updateService(input: Service): Promise<Service>;
  deleteService(id: string): Promise<void>;
  listUsers(): Promise<AdminUser[]>;
  createUser(input: Omit<AdminUser, "id" | "avatar" | "joined">): Promise<AdminUser>;
  updateUser(input: AdminUser): Promise<AdminUser>;
  listActivity(): Promise<ActivityItem[]>;
  getCurrentUser(): Promise<AdminUser>;
  login(email: string, password: string): Promise<AdminUser>;
  logout(): Promise<void>;
  createAccount(input: { name: string; email: string; password: string }): Promise<AdminUser>;
}
