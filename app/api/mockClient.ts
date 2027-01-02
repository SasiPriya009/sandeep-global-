import type { ActivityItem, AdminUser, ApiClient, Order, Service } from "./types";
import { getPreviewState } from "./previewState";

const orders: Order[] = [
  { id: "ORD-1048", customer: "Avery Morgan", email: "avery@example.com", amount: 1240, status: "Paid", date: "Jan 02, 2027" },
  { id: "ORD-1047", customer: "Jordan Lee", email: "jordan@example.com", amount: 880, status: "Pending", date: "Jan 02, 2027" },
  { id: "ORD-1046", customer: "Priya Shah", email: "priya@example.com", amount: 2190, status: "Paid", date: "Jan 01, 2027" },
  { id: "ORD-1045", customer: "Mateo Garcia", email: "mateo@example.com", amount: 340, status: "Refunded", date: "Dec 31, 2026" },
  { id: "ORD-1044", customer: "Taylor Kim", email: "taylor@example.com", amount: 1560, status: "Paid", date: "Dec 30, 2026" },
];

const services: Service[] = [
  { id: "SVC-201", name: "Managed Cloud", category: "Infrastructure", price: 249, status: "Active", description: "Monitoring, updates, and 24/7 infrastructure operations.", image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=900&q=80" },
  { id: "SVC-202", name: "Security Review", category: "Security", price: 899, status: "Active", description: "A focused assessment of access, configuration, and vulnerabilities.", image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&w=900&q=80" },
  { id: "SVC-203", name: "Data Migration", category: "Engineering", price: 1299, status: "Paused", description: "Structured migration planning and application data movement.", image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=900&q=80" },
];

const users: AdminUser[] = [
  { id: "USR-301", name: "Olivia Martin", email: "olivia@northstar.io", role: "Admin", status: "Active", avatar: "https://i.pravatar.cc/96?u=olivia", joined: "Jan 10, 2026" },
  { id: "USR-302", name: "Liam Chen", email: "liam@northstar.io", role: "Manager", status: "Active", avatar: "https://i.pravatar.cc/96?u=liam", joined: "Mar 18, 2026" },
  { id: "USR-303", name: "Emma Wilson", email: "emma@northstar.io", role: "Support", status: "Invited", avatar: "https://i.pravatar.cc/96?u=emma", joined: "Dec 20, 2026" },
];

const activity: ActivityItem[] = [
  { id: "ACT-1", title: "Payment received", detail: "Avery Morgan paid $1,240", time: "12 min ago", tone: "success" },
  { id: "ACT-2", title: "Service paused", detail: "Data Migration is under review", time: "1 hr ago", tone: "warning" },
  { id: "ACT-3", title: "New team invitation", detail: "Emma Wilson was invited", time: "3 hrs ago", tone: "info" },
];

let orderRows = [...orders];
let serviceRows = [...services];
let userRows = [...users];

async function settle<T>(value: T): Promise<T> {
  await new Promise((resolve) => setTimeout(resolve, 400));
  const state = getPreviewState();
  if (state === "loading") return await new Promise<T>(() => undefined);
  if (state === "error") throw new Error("The service is temporarily unavailable.");
  if (state === "empty" && Array.isArray(value)) return [] as T;
  return value;
}

export const mockClient: ApiClient = {
  async listOrders() { return settle(orderRows); },
  async cancelOrder(id) {
    await settle(undefined);
    orderRows = orderRows.map((order) => order.id === id ? { ...order, status: "Refunded" } : order);
    const found = orderRows.find((order) => order.id === id);
    if (!found) throw new Error("Order not found");
    return found;
  },
  async listServices() { return settle(serviceRows); },
  async createService(input) {
    const created: Service = { ...input, id: `SVC-${Date.now()}` };
    serviceRows = [created, ...serviceRows];
    return settle(created);
  },
  async updateService(input) {
    serviceRows = serviceRows.map((service) => service.id === input.id ? input : service);
    return settle(input);
  },
  async deleteService(id) {
    await settle(undefined);
    serviceRows = serviceRows.filter((service) => service.id !== id);
  },
  async listUsers() { return settle(userRows); },
  async createUser(input) {
    const created: AdminUser = { ...input, id: `USR-${Date.now()}`, avatar: `https://i.pravatar.cc/96?u=${encodeURIComponent(input.email)}`, joined: "Today" };
    userRows = [created, ...userRows];
    return settle(created);
  },
  async updateUser(input) {
    userRows = userRows.map((user) => user.id === input.id ? input : user);
    return settle(input);
  },
  async listActivity() { return settle(activity); },
  async getCurrentUser() { return settle(userRows[0]); },
  async login(email, password) {
    await settle(undefined);
    if (!email || !password) throw new Error("Email and password are required.");
    return userRows[0];
  },
  async logout() { await new Promise((resolve) => setTimeout(resolve, 150)); },
  async createAccount(input) {
    if (!input.name || !input.email || input.password.length < 8) throw new Error("Use a name, valid email, and password with at least 8 characters.");
    return this.createUser({ name: input.name, email: input.email, role: "Support", status: "Active" });
  },
};
