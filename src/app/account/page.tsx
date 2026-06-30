"use client";

import { useState } from "react";
import Link from "next/link";
import { User, Package, Calendar as CalendarIcon, FileText, LogOut, Shield } from "lucide-react";
import { formatCurrency, cn } from "@/lib/utils";

export default function AccountPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authMode, setAuthMode] = useState<"login" | "register">("login");
  const [activeTab, setActiveTab] = useState<"profile" | "orders" | "appointments" | "prescriptions">("profile");

  const handleAuth = (e: React.FormEvent) => {
    e.preventDefault();
    setIsAuthenticated(true);
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center py-20 px-4 bg-brand-surface-alt/30">
        <div className="w-full max-w-md bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
          
          {/* Tabs */}
          <div className="flex border-b border-gray-100">
            <button
              onClick={() => setAuthMode("login")}
              className={cn(
                "flex-1 py-4 font-bold text-sm transition-colors relative",
                authMode === "login" ? "text-brand-primary" : "text-brand-text-muted hover:text-brand-text"
              )}
            >
              Sign In
              {authMode === "login" && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-primary" />
              )}
            </button>
            <button
              onClick={() => setAuthMode("register")}
              className={cn(
                "flex-1 py-4 font-bold text-sm transition-colors relative",
                authMode === "register" ? "text-brand-primary" : "text-brand-text-muted hover:text-brand-text"
              )}
            >
              Create Account
              {authMode === "register" && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-primary" />
              )}
            </button>
          </div>

          <div className="p-8">
            <h1 className="text-2xl font-bold mb-6 text-center">
              {authMode === "login" ? "Welcome Back" : "Join Jicho"}
            </h1>
            
            <form onSubmit={handleAuth} className="space-y-4">
              {authMode === "register" && (
                <div>
                  <label className="block text-sm font-medium mb-1">Full Name</label>
                  <input required type="text" className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-brand-primary focus:ring-1 focus:ring-brand-primary" />
                </div>
              )}
              
              <div>
                <label className="block text-sm font-medium mb-1">Email Address</label>
                <input required type="email" className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-brand-primary focus:ring-1 focus:ring-brand-primary" />
              </div>
              
              <div>
                <div className="flex justify-between items-center mb-1">
                  <label className="block text-sm font-medium">Password</label>
                  {authMode === "login" && (
                    <button type="button" className="text-xs text-brand-primary hover:underline font-medium">Forgot password?</button>
                  )}
                </div>
                <input required type="password" className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-brand-primary focus:ring-1 focus:ring-brand-primary" />
              </div>

              <button type="submit" className="w-full bg-brand-primary text-white py-4 rounded-xl font-bold hover:bg-brand-primary-light transition-colors mt-6 shadow-lg shadow-brand-primary/20 hover:scale-[1.02]">
                {authMode === "login" ? "Sign In" : "Create Account"}
              </button>
            </form>
          </div>
        </div>
      </div>
    );
  }

  // Mock Data for Account
  const MOCK_USER = {
    name: "Sarah Wanjiku",
    email: "sarah.w@example.com",
    phone: "+254 700 111 222",
    joinDate: "Jan 2024"
  };

  const MOCK_ORDERS = [
    { id: "ORD-8902", date: "Feb 15, 2025", total: 12500, status: "Delivered", items: 2 },
    { id: "ORD-7441", date: "Nov 02, 2024", total: 8500, status: "Delivered", items: 1 }
  ];

  const MOCK_APPOINTMENTS = [
    { id: "APT-223", date: "April 10, 2025", time: "10:30 AM", service: "Comprehensive Eye Exam", branch: "Jicho Westlands", doctor: "Dr. Amina Osei", status: "Upcoming" },
    { id: "APT-155", date: "Jan 05, 2024", time: "2:00 PM", service: "Contact Lens Fitting", branch: "Jicho CBD", doctor: "Dr. James Kariuki", status: "Completed" }
  ];

  const MOCK_PRESCRIPTIONS = [
    { id: "RX-4001", date: "Jan 05, 2024", doctor: "Dr. James Kariuki", 
      details: {
        od: { sph: "-2.00", cyl: "-0.50", axis: "180" },
        os: { sph: "-1.75", cyl: "-0.25", axis: "175" },
        pd: "62"
      },
      validUntil: "Jan 05, 2026"
    }
  ];

  return (
    <div className="pb-24">
      <div className="bg-brand-surface-alt py-12 md:py-16">
        <div className="container mx-auto px-4 md:px-6">
          <h1 className="text-3xl md:text-4xl font-heading font-bold text-brand-primary-dark">
            My Account
          </h1>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6 mt-12">
        <div className="grid lg:grid-cols-4 gap-8">
          
          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-2">
            {[
              { id: "profile", label: "Profile Details", icon: User },
              { id: "orders", label: "Order History", icon: Package },
              { id: "appointments", label: "Appointments", icon: CalendarIcon },
              { id: "prescriptions", label: "My Prescriptions", icon: FileText },
            ].map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={cn(
                    "w-full flex items-center gap-3 px-6 py-4 rounded-xl font-medium transition-colors text-left",
                    activeTab === tab.id 
                      ? "bg-brand-primary text-white" 
                      : "bg-white hover:bg-gray-50 text-brand-text"
                  )}
                >
                  <Icon className="w-5 h-5 shrink-0" />
                  {tab.label}
                </button>
              )
            })}

            <button 
              onClick={() => setIsAuthenticated(false)}
              className="w-full flex items-center gap-3 px-6 py-4 rounded-xl font-medium transition-colors text-left text-brand-error hover:bg-red-50 mt-8"
            >
              <LogOut className="w-5 h-5 shrink-0" />
              Sign Out
            </button>
          </div>

          {/* Main Content Area */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 md:p-8 min-h-[500px]">
              
              {/* Profile */}
              {activeTab === "profile" && (
                <div className="animate-in fade-in duration-300">
                  <h2 className="text-2xl font-bold mb-6 border-b border-gray-100 pb-4">Profile Details</h2>
                  <div className="grid sm:grid-cols-2 gap-8 mb-8">
                    <div>
                      <h4 className="text-sm font-medium text-brand-text-muted mb-1">Full Name</h4>
                      <p className="font-semibold text-lg">{MOCK_USER.name}</p>
                    </div>
                    <div>
                      <h4 className="text-sm font-medium text-brand-text-muted mb-1">Email Address</h4>
                      <p className="font-semibold text-lg">{MOCK_USER.email}</p>
                    </div>
                    <div>
                      <h4 className="text-sm font-medium text-brand-text-muted mb-1">Phone Number</h4>
                      <p className="font-semibold text-lg">{MOCK_USER.phone}</p>
                    </div>
                    <div>
                      <h4 className="text-sm font-medium text-brand-text-muted mb-1">Member Since</h4>
                      <p className="font-semibold text-lg">{MOCK_USER.joinDate}</p>
                    </div>
                  </div>
                  <button className="bg-brand-primary/10 text-brand-primary font-bold px-6 py-2.5 rounded-full hover:bg-brand-primary hover:text-white transition-colors">
                    Edit Details
                  </button>
                </div>
              )}

              {/* Orders */}
              {activeTab === "orders" && (
                <div className="animate-in fade-in duration-300">
                  <h2 className="text-2xl font-bold mb-6 border-b border-gray-100 pb-4">Order History</h2>
                  <div className="space-y-4">
                    {MOCK_ORDERS.map(order => (
                      <div key={order.id} className="border border-gray-100 rounded-xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div>
                          <div className="flex items-center gap-3 mb-1">
                            <span className="font-bold">{order.id}</span>
                            <span className="text-xs bg-brand-success/10 text-brand-success font-bold px-2 py-0.5 rounded uppercase tracking-wider">{order.status}</span>
                          </div>
                          <p className="text-sm text-brand-text-muted">{order.date} • {order.items} items</p>
                        </div>
                        <div className="flex items-center gap-6">
                          <span className="font-bold text-lg">{formatCurrency(order.total)}</span>
                          <button className="text-brand-primary font-semibold text-sm hover:underline">View Details</button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Appointments */}
              {activeTab === "appointments" && (
                <div className="animate-in fade-in duration-300">
                  <div className="flex justify-between items-center mb-6 border-b border-gray-100 pb-4">
                    <h2 className="text-2xl font-bold">Appointments</h2>
                    <Link href="/book" className="text-sm font-bold text-brand-primary hover:underline">Book New</Link>
                  </div>
                  <div className="space-y-4">
                    {MOCK_APPOINTMENTS.map(apt => (
                      <div key={apt.id} className="border border-gray-100 rounded-xl p-6 flex flex-col sm:flex-row gap-6">
                        <div className="bg-brand-surface-alt rounded-lg p-4 text-center min-w-[100px] flex flex-col justify-center">
                          <span className="text-sm text-brand-text-muted uppercase font-bold">{apt.date.split(' ')[0]}</span>
                          <span className="text-2xl font-bold font-heading">{apt.date.split(' ')[1].replace(',', '')}</span>
                          <span className="text-brand-primary font-bold mt-1 text-sm">{apt.time}</span>
                        </div>
                        <div className="flex-1 flex flex-col justify-center">
                          <div className="flex items-center gap-3 mb-1">
                            <h4 className="font-bold text-lg">{apt.service}</h4>
                            <span className={cn(
                              "text-xs font-bold px-2 py-0.5 rounded uppercase tracking-wider",
                              apt.status === "Upcoming" ? "bg-brand-accent/10 text-brand-accent" : "bg-gray-100 text-gray-500"
                            )}>
                              {apt.status}
                            </span>
                          </div>
                          <p className="text-sm text-brand-text-muted mb-2">{apt.branch} • {apt.doctor}</p>
                          {apt.status === "Upcoming" && (
                            <div className="flex gap-4 mt-2">
                              <button className="text-sm text-brand-primary font-semibold hover:underline">Reschedule</button>
                              <button className="text-sm text-brand-error font-semibold hover:underline">Cancel</button>
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Prescriptions */}
              {activeTab === "prescriptions" && (
                <div className="animate-in fade-in duration-300">
                  <h2 className="text-2xl font-bold mb-6 border-b border-gray-100 pb-4">My Prescriptions</h2>
                  <div className="space-y-6">
                    {MOCK_PRESCRIPTIONS.map(rx => (
                      <div key={rx.id} className="border border-gray-100 rounded-2xl overflow-hidden">
                        <div className="bg-brand-primary/5 p-4 flex justify-between items-center border-b border-gray-100">
                          <div>
                            <span className="font-bold flex items-center gap-2"><Shield className="w-4 h-4 text-brand-primary" /> Verified Prescription</span>
                            <span className="text-sm text-brand-text-muted">Issued: {rx.date} • {rx.doctor}</span>
                          </div>
                          <span className="text-sm font-medium px-3 py-1 bg-white rounded-full text-brand-success border border-brand-success/20">Valid until {rx.validUntil}</span>
                        </div>
                        
                        <div className="p-6 overflow-x-auto">
                          <table className="w-full text-sm text-left min-w-[500px]">
                            <thead className="text-xs text-brand-text-muted uppercase bg-gray-50">
                              <tr>
                                <th className="px-4 py-3 rounded-tl-lg">Eye</th>
                                <th className="px-4 py-3">Sphere (SPH)</th>
                                <th className="px-4 py-3">Cylinder (CYL)</th>
                                <th className="px-4 py-3 rounded-tr-lg">Axis</th>
                              </tr>
                            </thead>
                            <tbody>
                              <tr className="border-b border-gray-50">
                                <td className="px-4 py-4 font-bold">OD (Right)</td>
                                <td className="px-4 py-4">{rx.details.od.sph}</td>
                                <td className="px-4 py-4">{rx.details.od.cyl}</td>
                                <td className="px-4 py-4">{rx.details.od.axis}</td>
                              </tr>
                              <tr>
                                <td className="px-4 py-4 font-bold">OS (Left)</td>
                                <td className="px-4 py-4">{rx.details.os.sph}</td>
                                <td className="px-4 py-4">{rx.details.os.cyl}</td>
                                <td className="px-4 py-4">{rx.details.os.axis}</td>
                              </tr>
                            </tbody>
                          </table>
                          <div className="mt-4 pt-4 border-t border-gray-100 text-sm">
                            <span className="font-bold mr-2">PD (Pupillary Distance):</span> {rx.details.pd}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-8 p-6 bg-brand-surface-alt rounded-xl text-center">
                    <p className="text-brand-text-muted mb-4">Want to use a prescription from another doctor?</p>
                    <button className="bg-white border border-gray-200 font-bold px-6 py-2.5 rounded-full hover:border-brand-primary transition-colors text-sm">
                      Upload Prescription
                    </button>
                  </div>
                </div>
              )}

            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
