"use client";

import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import Image from "next/image";
import {
  Avatar,
  Badge,
  Button,
  Card,
  CardHeader,
  Field,
  FluentProvider,
  Input,
  Menu,
  MenuItem,
  MenuList,
  MenuPopover,
  MenuTrigger,
  MessageBar,
  MessageBarBody,
  Select,
  Skeleton,
  SkeletonItem,
  Tab,
  TabList,
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableHeaderCell,
  TableRow,
  Text,
  Title1,
  Title2,
  Title3,
  webDarkTheme,
  webLightTheme,
} from "@fluentui/react-components";
import {
  AddRegular,
  AppsRegular,
  DocumentRegular,
  HomeRegular,
  PeopleRegular,
  SearchRegular,
  SettingsRegular,
  WeatherMoonRegular,
  WeatherSunnyRegular,
} from "@fluentui/react-icons";
import { api } from "./api";
import { getPreviewState, setPreviewState } from "./api/previewState";
import type { ActivityItem, AdminUser, Order, PreviewDataState, Service } from "./api/types";

type ViewName = "Dashboard" | "Orders" | "Services" | "Users";

const currency = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

function StateView({ state, title, onRetry }: { state: "loading" | "error" | "empty"; title: string; onRetry?: () => void }) {
  if (state === "loading") {
    return (
      <Card>
        <Skeleton><SkeletonItem size={24} /><SkeletonItem size={16} /><SkeletonItem size={16} /></Skeleton>
      </Card>
    );
  }
  if (state === "error") {
    return (
      <MessageBar intent="error">
        <MessageBarBody>{title} could not be loaded. Check your connection and try again.</MessageBarBody>
      </MessageBar>
    );
  }
  return (
    <Card>
      <CardHeader
        header={<Title3>No {title.toLowerCase()} found</Title3>}
        description={<Text>There is nothing to show yet. Add the first item to get started.</Text>}
      />
      {onRetry && <Button appearance="primary" onClick={onRetry}>Add item</Button>}
    </Card>
  );
}

export default function AdminPortal() {
  const [dark, setDark] = useState(false);
  const [authenticated, setAuthenticated] = useState(true);
  const [showCreateAccount, setShowCreateAccount] = useState(false);
  const [view, setView] = useState<ViewName>("Dashboard");
  const [previewState, setPreviewStateOnly] = useState<PreviewDataState>(() => getPreviewState());
  const [orders, setOrders] = useState<Order[]>([]);
  const [services, setServices] = useState<Service[]>([]);
  const [users, setUsers] = useState<AdminUser[]>([]);
  const [activity, setActivity] = useState<ActivityItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [orderSearch, setOrderSearch] = useState("");
  const [orderStatus, setOrderStatus] = useState("All");
  const [serviceSearch, setServiceSearch] = useState("");
  const [userSearch, setUserSearch] = useState("");
  const [userRole, setUserRole] = useState("All");
  const [userStatus, setUserStatus] = useState("All");
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [serviceEditor, setServiceEditor] = useState<Service | null>(null);
  const [showServiceEditor, setShowServiceEditor] = useState(false);
  const [showUserEditor, setShowUserEditor] = useState(false);
  const [toast, setToast] = useState("");

  async function loadData() {
    setLoading(true);
    setError("");
    try {
      const [orderRows, serviceRows, userRows, activityRows] = await Promise.all([
        api.listOrders(),
        api.listServices(),
        api.listUsers(),
        api.listActivity(),
      ]);
      setOrders(orderRows);
      setServices(serviceRows);
      setUsers(userRows);
      setActivity(activityRows);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Unable to load portal data.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    const timer = window.setTimeout(() => {
      void loadData();
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? "dark" : "light";
  }, [dark]);

  function switchPreviewState(state: PreviewDataState) {
    setPreviewStateOnly(state);
    setPreviewState(state);
  }

  async function cancelOrder(order: Order) {
    if (!window.confirm(`Cancel and refund ${order.id}?`)) return;
    try {
      const updated = await api.cancelOrder(order.id);
      setOrders((current) => current.map((row) => row.id === updated.id ? updated : row));
      setSelectedOrder(updated);
      setToast(`${order.id} was refunded`);
    } catch (caught) {
      setToast(caught instanceof Error ? caught.message : "Unable to cancel order");
    }
  }

  async function saveService(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const input = {
      name: String(form.get("name") ?? ""),
      category: String(form.get("category") ?? ""),
      price: Number(form.get("price") ?? 0),
      status: String(form.get("status") ?? "Active") as Service["status"],
      description: String(form.get("description") ?? ""),
      image: serviceEditor?.image ?? "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=900&q=80",
    };
    try {
      if (serviceEditor) {
        const updated = await api.updateService({ ...serviceEditor, ...input });
        setServices((current) => current.map((row) => row.id === updated.id ? updated : row));
        setToast("Service updated");
      } else {
        const created = await api.createService(input);
        setServices((current) => [created, ...current]);
        setToast("Service created");
      }
      setShowServiceEditor(false);
      setServiceEditor(null);
    } catch (caught) {
      setToast(caught instanceof Error ? caught.message : "Unable to save service");
    }
  }

  async function deleteService(service: Service) {
    if (!window.confirm(`Delete ${service.name}?`)) return;
    await api.deleteService(service.id);
    setServices((current) => current.filter((row) => row.id !== service.id));
    setToast("Service deleted");
  }

  const filteredOrders = orders.filter((order) =>
    `${order.id} ${order.customer} ${order.email}`.toLowerCase().includes(orderSearch.toLowerCase()) &&
    (orderStatus === "All" || order.status === orderStatus)
  );
  const filteredServices = services.filter((service) =>
    `${service.name} ${service.category}`.toLowerCase().includes(serviceSearch.toLowerCase())
  );
  const filteredUsers = users.filter((user) =>
    `${user.name} ${user.email}`.toLowerCase().includes(userSearch.toLowerCase()) &&
    (userRole === "All" || user.role === userRole) &&
    (userStatus === "All" || user.status === userStatus)
  );

  if (!authenticated) {
    if (showCreateAccount) {
      return (
        <FluentProvider theme={dark ? webDarkTheme : webLightTheme}>
          <main className="login-page">
            <Card className="login-card">
              <CardHeader header={<Title2>Create account</Title2>} description={<Text>Set up a simulated administrator account.</Text>} />
              <form onSubmit={async (event) => {
                event.preventDefault();
                const form = new FormData(event.currentTarget);
                try {
                  await api.createAccount({ name: String(form.get("name")), email: String(form.get("email")), password: String(form.get("password")) });
                  setToast("Account created");
                  setShowCreateAccount(false);
                  setAuthenticated(true);
                } catch (caught) {
                  setToast(caught instanceof Error ? caught.message : "Unable to create account");
                }
              }}>
                <div className="form-grid" style={{ marginTop: 20 }}>
                  <Field label="Full name" required><Input name="name" /></Field>
                  <Field label="Email" required><Input name="email" type="email" /></Field>
                  <Field label="Password" required validationState="warning" validationMessage="Use at least 8 characters"><Input name="password" type="password" /></Field>
                </div>
                <div style={{ display: "flex", gap: 8, marginTop: 18 }}>
                  <Button type="submit" appearance="primary">Create account</Button>
                  <Button onClick={() => setShowCreateAccount(false)}>Back to sign in</Button>
                </div>
              </form>
            </Card>
          </main>
        </FluentProvider>
      );
    }
    return (
      <FluentProvider theme={dark ? webDarkTheme : webLightTheme}>
        <main className="login-page">
          <Card className="login-card">
            <div className="brand" style={{ paddingLeft: 0 }}>
              <span className="brand-mark">N</span>
              <Title2>Northstar Admin</Title2>
            </div>
            <Text block style={{ marginBottom: 18 }}>Sign in to the admin portal.</Text>
            <form onSubmit={async (event) => {
              event.preventDefault();
              const form = new FormData(event.currentTarget);
              try {
                await api.login(String(form.get("email")), String(form.get("password")));
                setAuthenticated(true);
              } catch (caught) {
                setToast(caught instanceof Error ? caught.message : "Sign-in failed");
              }
            }}>
              <Field label="Email" required><Input name="email" type="email" placeholder="admin@northstar.io" /></Field>
              <Field label="Password" required><Input name="password" type="password" /></Field>
              {toast && <MessageBar intent="error"><MessageBarBody>{toast}</MessageBarBody></MessageBar>}
              <div style={{ display: "flex", gap: 8, marginTop: 18 }}>
                <Button type="submit" appearance="primary">Sign in</Button>
                <Button onClick={() => setShowCreateAccount(true)}>Create account</Button>
              </div>
            </form>
          </Card>
        </main>
      </FluentProvider>
    );
  }

  function navigation() {
    return (
      <TabList vertical selectedValue={view} onTabSelect={(_, data) => setView(data.value as ViewName)}>
        <Tab value="Dashboard" icon={<HomeRegular />}>Dashboard</Tab>
        <Tab value="Orders" icon={<DocumentRegular />}>Orders</Tab>
        <Tab value="Services" icon={<AppsRegular />}>Services</Tab>
        <Tab value="Users" icon={<PeopleRegular />}>Users</Tab>
      </TabList>
    );
  }

  return (
    <FluentProvider theme={dark ? webDarkTheme : webLightTheme}>
      <div className="admin-app">
        <div className="app-shell">
          <aside className="sidebar">
            <div className="brand"><span className="brand-mark">N</span><Title3>Northstar</Title3></div>
            {navigation()}
          </aside>
          <main className="main-area">
            <header className="topbar">
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <Menu>
                  <MenuTrigger disableButtonEnhancement>
                    <Button className="mobile-menu" icon={<AppsRegular />} aria-label="Open navigation" />
                  </MenuTrigger>
                  <MenuPopover><MenuList>
                    {(["Dashboard", "Orders", "Services", "Users"] as ViewName[]).map((item) =>
                      <MenuItem key={item} onClick={() => setView(item)}>{item}</MenuItem>
                    )}
                  </MenuList></MenuPopover>
                </Menu>
                <Title2>{view}</Title2>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <Button icon={dark ? <WeatherSunnyRegular /> : <WeatherMoonRegular />} onClick={() => setDark((current) => !current)} aria-label="Toggle theme" />
                <Avatar name="Olivia Martin" image={{ src: "https://i.pravatar.cc/96?u=olivia" }} />
                <Menu>
                  <MenuTrigger disableButtonEnhancement><Button appearance="subtle" icon={<SettingsRegular />}>Olivia</Button></MenuTrigger>
                  <MenuPopover><MenuList><MenuItem onClick={() => setAuthenticated(false)}>Sign out</MenuItem></MenuList></MenuPopover>
                </Menu>
              </div>
            </header>

            <div className="content">
              {loading && previewState !== "data" && previewState !== "error" ? <StateView state="loading" title={view} /> :
                error || previewState === "error" ? <StateView state="error" title={view} onRetry={loadData} /> :
                previewState === "empty" ? <StateView state="empty" title={view} onRetry={() => setView("Services")} /> :
                <>
                  {view === "Dashboard" && (
                    <>
                      <Card className="hero-card">
                        <svg className="hero-mesh" viewBox="0 0 800 400" preserveAspectRatio="none" aria-hidden="true">
                          <defs><radialGradient id="mesh1"><stop offset="0" stopColor="#a7dcff" stopOpacity=".5" /><stop offset="1" stopColor="#a7dcff" stopOpacity="0" /></radialGradient></defs>
                          <circle cx="650" cy="120" r="260" fill="url(#mesh1)" />
                        </svg>
                        <div className="eyebrow">Operations overview</div>
                        <h1>Good morning, Olivia</h1>
                        <Text block style={{ maxWidth: 620, opacity: .92 }}>Revenue is up 12% this month. Review today&apos;s orders and team activity.</Text>
                        <div style={{ display: "flex", gap: 8, marginTop: 18 }}>
                          <Button appearance="primary" style={{ background: "white", color: "#0f4d8f" }} onClick={() => setView("Orders")}>Review orders</Button>
                          <Button appearance="subtle" style={{ color: "white" }} onClick={() => setView("Services")}>Manage services</Button>
                        </div>
                      </Card>
                      <div className="kpi-grid">
                        {[
                          ["Revenue", "$12,420", "+12.4%", "Paid"],
                          ["Orders", "248", "+8.1%", "Fulfilled"],
                          ["Services", String(services.length), "+2.0%", "Active"],
                          ["Customers", "1,429", "+5.6%", "Growing"],
                        ].map(([label, value, change, caption]) => (
                          <Card key={label}>
                            <CardHeader header={<Text weight="semibold">{label}</Text>} action={<Badge appearance="tint" color="success">{change}</Badge>} />
                            <div style={{ padding: "0 16px 16px" }}><Title1>{value}</Title1><Text block size={200}>{caption}</Text></div>
                          </Card>
                        ))}
                      </div>
                      <div className="dashboard-grid">
                        <Card>
                          <CardHeader header={<Title3>Revenue trend</Title3>} description={<Text>Last 7 days</Text>} />
                          <div style={{ height: 220, display: "flex", alignItems: "end", gap: 12, padding: "16px 24px 24px" }}>
                            {[42,58,50,74,66,88,82].map((height, index) => (
                              <div key={index} style={{ flex: 1, height: `${height}%`, borderRadius: 8, background: "linear-gradient(180deg,#50a0dd,#0f6cbd)", opacity: .72 }} />
                            ))}
                          </div>
                        </Card>
                        <Card>
                          <CardHeader header={<Title3>Recent activity</Title3>} />
                          <div style={{ display: "grid", gap: 4, padding: "0 16px 16px" }}>
                            {activity.map((item) => (
                              <div key={item.id} style={{ display: "grid", gridTemplateColumns: "36px 1fr", gap: 10, padding: "10px 0" }}>
                                <Avatar name={item.title} color={item.tone === "warning" ? "colorful" : "brand"} />
                                <div><Text weight="semibold" block>{item.title}</Text><Text size={200} block>{item.detail}</Text><Text size={100}>{item.time}</Text></div>
                              </div>
                            ))}
                          </div>
                        </Card>
                      </div>
                    </>
                  )}

                  {view === "Orders" && (
                    <>
                      <Card style={{ marginBottom: 16 }}>
                        <div style={{ display: "flex", flexWrap: "wrap", gap: 10, padding: 16, alignItems: "end" }}>
                          <Field label="Search">
                            <Input contentBefore={<SearchRegular />} value={orderSearch} onChange={(_, data) => setOrderSearch(data.value)} placeholder="Order or customer" />
                          </Field>
                          <Field label="Status">
                            <Select value={orderStatus} onChange={(_, data) => setOrderStatus(data.value)}>
                              <option>All</option><option>Paid</option><option>Pending</option><option>Refunded</option>
                            </Select>
                          </Field>
                        </div>
                      </Card>
                      <Card>
                        <CardHeader header={<Title3>Orders</Title3>} description={<Text>{filteredOrders.length} results</Text>} />
                        <div className="table-wrap">
                          <Table>
                            <TableHeader><TableRow><TableHeaderCell>Order</TableHeaderCell><TableHeaderCell>Customer</TableHeaderCell><TableHeaderCell>Total</TableHeaderCell><TableHeaderCell>Status</TableHeaderCell><TableHeaderCell>Date</TableHeaderCell><TableHeaderCell>Action</TableHeaderCell></TableRow></TableHeader>
                            <TableBody>{filteredOrders.map((order) => (
                              <TableRow key={order.id}>
                                <TableCell><Button appearance="subtle" onClick={() => setSelectedOrder(order)}>{order.id}</Button></TableCell>
                                <TableCell>{order.customer}<Text block size={200}>{order.email}</Text></TableCell>
                                <TableCell>{currency.format(order.amount)}</TableCell>
                                <TableCell><Badge color={order.status === "Paid" ? "success" : order.status === "Refunded" ? "danger" : "warning"}>{order.status}</Badge></TableCell>
                                <TableCell>{order.date}</TableCell>
                                <TableCell>{order.status !== "Refunded" && <Button onClick={() => cancelOrder(order)}>Refund</Button>}</TableCell>
                              </TableRow>
                            ))}</TableBody>
                          </Table>
                        </div>
                      </Card>
                      {selectedOrder && (
                        <Card style={{ marginTop: 16 }}>
                          <CardHeader header={<Title3>{selectedOrder.id} details</Title3>} action={<Button onClick={() => setSelectedOrder(null)}>Close</Button>} />
                          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 12, padding: "0 16px 16px" }}>
                            <Text block><b>Customer</b><br />{selectedOrder.customer}</Text>
                            <Text block><b>Total</b><br />{currency.format(selectedOrder.amount)}</Text>
                            <Text block><b>Status</b><br />{selectedOrder.status}</Text>
                          </div>
                        </Card>
                      )}
                    </>
                  )}

                  {view === "Services" && (
                    <>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "end", gap: 12, marginBottom: 16 }}>
                        <Field label="Search services"><Input contentBefore={<SearchRegular />} value={serviceSearch} onChange={(_, data) => setServiceSearch(data.value)} /></Field>
                        <Button appearance="primary" icon={<AddRegular />} onClick={() => { setServiceEditor(null); setShowServiceEditor(true); }}>Add service</Button>
                      </div>
                      {showServiceEditor && (
                        <Card style={{ marginBottom: 16 }}>
                          <CardHeader header={<Title3>{serviceEditor ? "Edit service" : "Add service"}</Title3>} />
                          <form onSubmit={saveService} style={{ padding: "0 16px 16px" }}>
                            <div className="form-grid">
                              <Field label="Name" required validationState="warning" validationMessage="Use a clear customer-facing name"><Input name="name" defaultValue={serviceEditor?.name ?? ""} /></Field>
                              <Field label="Category"><Input name="category" defaultValue={serviceEditor?.category ?? ""} /></Field>
                              <Field label="Price"><Input name="price" type="number" defaultValue={String(serviceEditor?.price ?? 0)} /></Field>
                              <Field label="Status"><Select name="status" defaultValue={serviceEditor?.status ?? "Active"}><option>Active</option><option>Paused</option></Select></Field>
                              <Field label="Description"><Input name="description" defaultValue={serviceEditor?.description ?? ""} /></Field>
                            </div>
                            <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
                              <Button type="submit" appearance="primary">Save</Button>
                              <Button onClick={() => setShowServiceEditor(false)}>Cancel</Button>
                            </div>
                          </form>
                        </Card>
                      )}
                      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(280px,1fr))", gap: 16 }}>
                        {filteredServices.map((service) => (
                          <Card key={service.id}>
                            <div style={{ position: "relative", height: 160, overflow: "hidden", borderRadius: "8px 8px 0 0", background: "#eef3f8" }}>
                              <Image src={service.image} alt="" fill unoptimized sizes="(max-width: 640px) 100vw, 320px" style={{ objectFit: "cover" }} />
                            </div>
                            <CardHeader
                              header={<Title3>{service.name}</Title3>}
                              description={<Text>{service.category}</Text>}
                              action={<Badge color={service.status === "Active" ? "success" : "warning"}>{service.status}</Badge>}
                            />
                            <div style={{ padding: "0 16px 16px" }}>
                              <Text block>{service.description}</Text>
                              <Text block weight="semibold" style={{ margin: "12px 0" }}>{currency.format(service.price)} / month</Text>
                              <div style={{ display: "flex", gap: 8 }}>
                                <Button onClick={() => { setServiceEditor(service); setShowServiceEditor(true); }}>Edit</Button>
                                <Button onClick={() => deleteService(service)}>Delete</Button>
                              </div>
                            </div>
                          </Card>
                        ))}
                      </div>
                    </>
                  )}

                  {view === "Users" && (
                    <>
                      <Card style={{ marginBottom: 16 }}>
                        <div style={{ display: "flex", flexWrap: "wrap", gap: 10, alignItems: "end", padding: 16 }}>
                          <Field label="Search"><Input contentBefore={<SearchRegular />} value={userSearch} onChange={(_, data) => setUserSearch(data.value)} /></Field>
                          <Field label="Role"><Select value={userRole} onChange={(_, data) => setUserRole(data.value)}><option>All</option><option>Admin</option><option>Manager</option><option>Support</option></Select></Field>
                          <Field label="Status"><Select value={userStatus} onChange={(_, data) => setUserStatus(data.value)}><option>All</option><option>Active</option><option>Invited</option><option>Suspended</option></Select></Field>
                          <Button appearance="primary" icon={<AddRegular />} onClick={() => setShowUserEditor(true)}>Add user</Button>
                        </div>
                      </Card>
                      {showUserEditor && (
                        <Card style={{ marginBottom: 16 }}>
                          <CardHeader header={<Title3>Add user</Title3>} action={<Button onClick={() => setShowUserEditor(false)}>Close</Button>} />
                          <form onSubmit={async (event) => {
                            event.preventDefault();
                            const form = new FormData(event.currentTarget);
                            try {
                              const created = await api.createUser({
                                name: String(form.get("name")),
                                email: String(form.get("email")),
                                role: String(form.get("role")) as AdminUser["role"],
                                status: String(form.get("status")) as AdminUser["status"],
                              });
                              setUsers((current) => [created, ...current]);
                              setShowUserEditor(false);
                              setToast("User added");
                            } catch (caught) {
                              setToast(caught instanceof Error ? caught.message : "Unable to add user");
                            }
                          }} style={{ padding: "0 16px 16px" }}>
                            <div className="form-grid">
                              <Field label="Name" required><Input name="name" /></Field>
                              <Field label="Email" required><Input name="email" type="email" /></Field>
                              <Field label="Role"><Select name="role" defaultValue="Support"><option>Admin</option><option>Manager</option><option>Support</option></Select></Field>
                              <Field label="Status"><Select name="status" defaultValue="Active"><option>Active</option><option>Invited</option><option>Suspended</option></Select></Field>
                            </div>
                            <Button type="submit" appearance="primary" style={{ marginTop: 12 }}>Add user</Button>
                          </form>
                        </Card>
                      )}
                      <Card>
                        <div className="table-wrap">
                          <Table>
                            <TableHeader><TableRow><TableHeaderCell>User</TableHeaderCell><TableHeaderCell>Role</TableHeaderCell><TableHeaderCell>Status</TableHeaderCell><TableHeaderCell>Joined</TableHeaderCell><TableHeaderCell>Action</TableHeaderCell></TableRow></TableHeader>
                            <TableBody>{filteredUsers.map((user) => (
                              <TableRow key={user.id}>
                                <TableCell><div style={{ display: "flex", alignItems: "center", gap: 10 }}><Avatar name={user.name} image={{ src: user.avatar }} /><div><Text weight="semibold" block>{user.name}</Text><Text size={200}>{user.email}</Text></div></div></TableCell>
                                <TableCell>{user.role}</TableCell>
                                <TableCell><Badge color={user.status === "Active" ? "success" : user.status === "Suspended" ? "danger" : "warning"}>{user.status}</Badge></TableCell>
                                <TableCell>{user.joined}</TableCell>
                                <TableCell><Menu><MenuTrigger disableButtonEnhancement><Button>Actions</Button></MenuTrigger><MenuPopover><MenuList>
                                  <MenuItem onClick={async () => {
                                    const updated = await api.updateUser({ ...user, status: user.status === "Suspended" ? "Active" : "Suspended" });
                                    setUsers((current) => current.map((row) => row.id === updated.id ? updated : row));
                                  }}>{user.status === "Suspended" ? "Activate" : "Suspend"}</MenuItem>
                                  <MenuItem onClick={async () => {
                                    const updated = await api.updateUser({ ...user, role: user.role === "Admin" ? "Manager" : "Admin" });
                                    setUsers((current) => current.map((row) => row.id === updated.id ? updated : row));
                                  }}>Toggle admin role</MenuItem>
                                </MenuList></MenuPopover></Menu></TableCell>
                              </TableRow>
                            ))}</TableBody>
                          </Table>
                        </div>
                      </Card>
                    </>
                  )}
                </>
              }
            </div>
          </main>
        </div>
        {process.env.NODE_ENV === "development" && (
          <div className="preview-switcher" aria-label="Mock data state">
            {(["data", "loading", "empty", "error"] as PreviewDataState[]).map((state) =>
              <Button key={state} size="small" appearance={previewState === state ? "primary" : "subtle"} onClick={() => switchPreviewState(state)}>{state}</Button>
            )}
          </div>
        )}
        {toast && (
          <div style={{ position: "fixed", right: 16, bottom: 68, zIndex: 60 }}>
            <MessageBar intent="success"><MessageBarBody>{toast}</MessageBarBody></MessageBar>
          </div>
        )}
      </div>
    </FluentProvider>
  );
}
