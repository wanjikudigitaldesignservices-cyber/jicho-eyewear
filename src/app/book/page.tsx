"use client";

import { useState } from "react";
import Image from "next/image";
import { CheckCircle2, Calendar as CalendarIcon, Clock, MapPin, User, ChevronRight } from "lucide-react";
import { SERVICES, BRANCHES, DOCTORS, TIME_SLOTS } from "@/lib/data";
import { cn } from "@/lib/utils";

export default function BookExamPage() {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [selectedService, setSelectedService] = useState("");
  const [selectedBranch, setSelectedBranch] = useState("");
  const [selectedDoctor, setSelectedDoctor] = useState("");
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);

  // Generate next 14 days for date picker
  const upcomingDates = Array.from({ length: 14 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() + i + 1); // Start from tomorrow
    // Skip Sundays (0) for some branches, but let's just show all for the UI
    return {
      date: d.toISOString().split('T')[0],
      dayName: d.toLocaleDateString('en-US', { weekday: 'short' }),
      dayNum: d.getDate(),
      month: d.toLocaleDateString('en-US', { month: 'short' }),
    };
  });

  const handleBooking = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSuccess(true);
  };

  if (isSuccess) {
    const service = SERVICES.find(s => s.id === selectedService);
    const branch = BRANCHES.find(b => b.id === selectedBranch);
    
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center px-4 py-20">
        <div className="w-24 h-24 bg-brand-success/10 rounded-full flex items-center justify-center text-brand-success mb-6">
          <CheckCircle2 className="w-12 h-12" />
        </div>
        <h1 className="text-3xl md:text-5xl font-heading font-bold text-center mb-6">
          Appointment Confirmed!
        </h1>
        <div className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100 max-w-md w-full mb-8">
          <h3 className="font-bold text-lg mb-4 text-center border-b border-gray-100 pb-4">Booking Details</h3>
          <div className="space-y-4">
            <div className="flex gap-3">
              <CheckCircle2 className="w-5 h-5 text-brand-primary shrink-0 mt-0.5" />
              <div>
                <p className="text-sm text-brand-text-muted font-medium">Service</p>
                <p className="font-semibold">{service?.title}</p>
              </div>
            </div>
            <div className="flex gap-3">
              <CalendarIcon className="w-5 h-5 text-brand-primary shrink-0 mt-0.5" />
              <div>
                <p className="text-sm text-brand-text-muted font-medium">Date & Time</p>
                <p className="font-semibold">{new Date(selectedDate).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })} at {selectedTime}</p>
              </div>
            </div>
            <div className="flex gap-3">
              <MapPin className="w-5 h-5 text-brand-primary shrink-0 mt-0.5" />
              <div>
                <p className="text-sm text-brand-text-muted font-medium">Location</p>
                <p className="font-semibold">{branch?.name}</p>
                <p className="text-sm text-brand-text-muted">{branch?.address}</p>
              </div>
            </div>
          </div>
        </div>
        <p className="text-brand-text-muted text-center max-w-md mb-8">
          We've sent a confirmation email to you. Please arrive 10 minutes before your scheduled time.
        </p>
        <button
          onClick={() => window.location.href = '/'}
          className="bg-brand-primary text-white px-8 py-3 rounded-full font-semibold hover:bg-brand-primary-light transition-colors"
        >
          Return Home
        </button>
      </div>
    );
  }

  return (
    <div className="pb-24">
      {/* Header */}
      <div className="bg-brand-surface-alt py-12 md:py-20 text-center px-4">
        <h1 className="text-4xl md:text-5xl font-heading font-bold text-brand-primary-dark mb-4">
          Book an Eye Exam
        </h1>
        <p className="text-xl text-brand-text-muted max-w-2xl mx-auto">
          Schedule your comprehensive eye examination with our expert optometrists.
        </p>
      </div>

      <div className="container mx-auto px-4 md:px-6 max-w-4xl -mt-8 relative z-10">
        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden flex flex-col md:flex-row">
          
          {/* Sidebar / Progress */}
          <div className="bg-brand-primary-dark text-white p-8 md:w-1/3">
            <h3 className="font-bold text-xl mb-8">Your Appointment</h3>
            
            <div className="space-y-6 relative before:absolute before:inset-0 before:ml-[11px] before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-white/20 before:to-transparent">
              {[
                { num: 1, label: "Select Service", val: SERVICES.find(s => s.id === selectedService)?.title },
                { num: 2, label: "Choose Branch", val: BRANCHES.find(b => b.id === selectedBranch)?.name },
                { num: 3, label: "Date & Time", val: selectedDate ? `${selectedDate} ${selectedTime}` : undefined },
                { num: 4, label: "Your Details", val: undefined },
              ].map((s) => (
                <div key={s.num} className="relative flex items-start gap-4">
                  <div className={cn(
                    "w-6 h-6 rounded-full flex items-center justify-center font-bold text-xs shrink-0 z-10",
                    step === s.num ? "bg-brand-accent text-white ring-4 ring-brand-accent/20" : 
                    step > s.num ? "bg-brand-success text-white" : "bg-white/10 text-white/50"
                  )}>
                    {step > s.num ? <CheckCircle2 className="w-4 h-4" /> : s.num}
                  </div>
                  <div>
                    <p className={cn(
                      "font-semibold",
                      step === s.num ? "text-white" : "text-white/60"
                    )}>
                      {s.label}
                    </p>
                    {s.val && <p className="text-sm text-brand-accent line-clamp-1">{s.val}</p>}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Main Form Area */}
          <div className="p-8 md:w-2/3">
            
            {/* Step 1: Service */}
            {step === 1 && (
              <div className="animate-in fade-in slide-in-from-right-4 duration-500">
                <h2 className="text-2xl font-bold mb-6">What service do you need?</h2>
                <div className="space-y-3">
                  {SERVICES.map((service) => (
                    <label 
                      key={service.id}
                      className={cn(
                        "flex items-start p-4 rounded-xl border-2 cursor-pointer transition-all",
                        selectedService === service.id 
                          ? "border-brand-primary bg-brand-primary/5" 
                          : "border-gray-100 hover:border-brand-primary/30"
                      )}
                    >
                      <input 
                        type="radio" 
                        name="service" 
                        value={service.id}
                        checked={selectedService === service.id}
                        onChange={(e) => setSelectedService(e.target.value)}
                        className="mt-1 mr-4 text-brand-primary focus:ring-brand-primary"
                      />
                      <div className="flex-1">
                        <div className="flex justify-between items-center mb-1">
                          <h4 className="font-bold text-brand-text">{service.title}</h4>
                          <span className="text-sm font-semibold text-brand-accent">{service.price}</span>
                        </div>
                        <p className="text-sm text-brand-text-muted">{service.description}</p>
                      </div>
                    </label>
                  ))}
                </div>
                <div className="mt-8 flex justify-end">
                  <button 
                    disabled={!selectedService}
                    onClick={() => setStep(2)}
                    className="bg-brand-primary text-white px-8 py-3 rounded-full font-semibold hover:bg-brand-primary-light transition-colors disabled:opacity-50 flex items-center gap-2"
                  >
                    Next Step <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* Step 2: Branch */}
            {step === 2 && (
              <div className="animate-in fade-in slide-in-from-right-4 duration-500">
                <h2 className="text-2xl font-bold mb-6">Choose a Branch</h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  {BRANCHES.map((branch) => (
                    <label 
                      key={branch.id}
                      className={cn(
                        "block p-4 rounded-xl border-2 cursor-pointer transition-all relative overflow-hidden group",
                        selectedBranch === branch.id 
                          ? "border-brand-primary ring-1 ring-brand-primary" 
                          : "border-gray-100 hover:border-brand-primary/30"
                      )}
                    >
                      <input 
                        type="radio" 
                        name="branch" 
                        value={branch.id}
                        checked={selectedBranch === branch.id}
                        onChange={(e) => {
                          setSelectedBranch(e.target.value);
                          // Reset doctor when branch changes
                          setSelectedDoctor("");
                        }}
                        className="absolute opacity-0"
                      />
                      <div className="relative h-24 mb-4 rounded-lg overflow-hidden">
                        <Image src={branch.image} alt={branch.name} fill className="object-cover group-hover:scale-105 transition-transform" />
                        {selectedBranch === branch.id && (
                          <div className="absolute inset-0 bg-brand-primary/20 flex items-center justify-center backdrop-blur-[2px]">
                            <CheckCircle2 className="w-8 h-8 text-white drop-shadow-md" />
                          </div>
                        )}
                      </div>
                      <h4 className="font-bold text-brand-text mb-1">{branch.name}</h4>
                      <p className="text-xs text-brand-text-muted flex items-start gap-1">
                        <MapPin className="w-3 h-3 shrink-0 mt-0.5" />
                        {branch.address}
                      </p>
                    </label>
                  ))}
                </div>

                <div className="mt-8 flex justify-between">
                  <button onClick={() => setStep(1)} className="text-brand-text-muted hover:text-brand-primary font-medium">Back</button>
                  <button 
                    disabled={!selectedBranch}
                    onClick={() => setStep(3)}
                    className="bg-brand-primary text-white px-8 py-3 rounded-full font-semibold hover:bg-brand-primary-light transition-colors disabled:opacity-50 flex items-center gap-2"
                  >
                    Next Step <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* Step 3: Date & Time */}
            {step === 3 && (
              <div className="animate-in fade-in slide-in-from-right-4 duration-500">
                <h2 className="text-2xl font-bold mb-2">Select Date & Time</h2>
                <p className="text-brand-text-muted mb-6">
                  {BRANCHES.find(b => b.id === selectedBranch)?.name}
                </p>
                
                {/* Optional: Doctor Selection */}
                <div className="mb-8">
                  <h4 className="text-sm font-semibold mb-3">Preferred Doctor (Optional)</h4>
                  <div className="flex gap-3 overflow-x-auto pb-2">
                    <button
                      onClick={() => setSelectedDoctor("")}
                      className={cn(
                        "px-4 py-2 rounded-full border text-sm font-medium shrink-0 transition-colors",
                        selectedDoctor === "" ? "border-brand-primary bg-brand-primary/5 text-brand-primary" : "border-gray-200"
                      )}
                    >
                      Anyone Available
                    </button>
                    {DOCTORS.filter(d => d.branch === selectedBranch).map((doc) => (
                      <button
                        key={doc.id}
                        onClick={() => setSelectedDoctor(doc.id)}
                        className={cn(
                          "px-4 py-2 rounded-full border text-sm font-medium shrink-0 transition-colors flex items-center gap-2",
                          selectedDoctor === doc.id ? "border-brand-primary bg-brand-primary/5 text-brand-primary" : "border-gray-200"
                        )}
                      >
                        <div className="w-6 h-6 rounded-full overflow-hidden relative">
                          <Image src={doc.image} alt={doc.name} fill className="object-cover" />
                        </div>
                        {doc.name}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Date Selection */}
                <div className="mb-8">
                  <h4 className="text-sm font-semibold mb-3">Select Date</h4>
                  <div className="flex gap-3 overflow-x-auto pb-4 snap-x">
                    {upcomingDates.map((d) => (
                      <button
                        key={d.date}
                        onClick={() => setSelectedDate(d.date)}
                        className={cn(
                          "flex flex-col items-center justify-center p-3 rounded-xl border-2 min-w-[80px] shrink-0 snap-start transition-all",
                          selectedDate === d.date 
                            ? "border-brand-primary bg-brand-primary text-white" 
                            : "border-gray-100 bg-white hover:border-brand-primary/30"
                        )}
                      >
                        <span className={cn("text-xs uppercase mb-1", selectedDate === d.date ? "text-white/80" : "text-brand-text-muted")}>
                          {d.month}
                        </span>
                        <span className="text-xl font-bold leading-none mb-1">{d.dayNum}</span>
                        <span className={cn("text-xs", selectedDate === d.date ? "text-white/80" : "text-brand-text-muted")}>
                          {d.dayName}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Time Selection */}
                {selectedDate && (
                  <div className="animate-in fade-in slide-in-from-bottom-4 duration-300">
                    <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
                      <Clock className="w-4 h-4" /> Available Times
                    </h4>
                    <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                      {TIME_SLOTS.map((time) => (
                        <button
                          key={time}
                          onClick={() => setSelectedTime(time)}
                          className={cn(
                            "py-2 px-3 text-sm rounded-lg border font-medium transition-colors text-center",
                            selectedTime === time
                              ? "border-brand-primary bg-brand-primary/5 text-brand-primary ring-1 ring-brand-primary"
                              : "border-gray-200 text-brand-text hover:border-brand-primary/50"
                          )}
                        >
                          {time}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <div className="mt-8 flex justify-between">
                  <button onClick={() => setStep(2)} className="text-brand-text-muted hover:text-brand-primary font-medium">Back</button>
                  <button 
                    disabled={!selectedDate || !selectedTime}
                    onClick={() => setStep(4)}
                    className="bg-brand-primary text-white px-8 py-3 rounded-full font-semibold hover:bg-brand-primary-light transition-colors disabled:opacity-50 flex items-center gap-2"
                  >
                    Next Step <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* Step 4: Details & Submit */}
            {step === 4 && (
              <div className="animate-in fade-in slide-in-from-right-4 duration-500">
                <h2 className="text-2xl font-bold mb-6">Patient Details</h2>
                <form onSubmit={handleBooking} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-1">First Name</label>
                      <input required type="text" className="w-full border border-gray-200 rounded-lg px-4 py-3 outline-none focus:border-brand-primary" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Last Name</label>
                      <input required type="text" className="w-full border border-gray-200 rounded-lg px-4 py-3 outline-none focus:border-brand-primary" />
                    </div>
                  </div>
                  
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-1">Email Address</label>
                      <input required type="email" className="w-full border border-gray-200 rounded-lg px-4 py-3 outline-none focus:border-brand-primary" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Phone Number</label>
                      <input required type="tel" className="w-full border border-gray-200 rounded-lg px-4 py-3 outline-none focus:border-brand-primary" />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-1">Reason for Visit / Special Requests</label>
                    <textarea rows={3} className="w-full border border-gray-200 rounded-lg px-4 py-3 outline-none focus:border-brand-primary resize-none"></textarea>
                  </div>

                  <div className="bg-brand-surface-alt p-4 rounded-xl mt-6 text-sm flex gap-3 items-start">
                    <User className="w-5 h-5 text-brand-primary shrink-0" />
                    <p className="text-brand-text-muted">
                      Payment is not required now. You will pay at the clinic after your examination. We accept major insurance providers.
                    </p>
                  </div>

                  <div className="mt-8 flex justify-between items-center">
                    <button type="button" onClick={() => setStep(3)} className="text-brand-text-muted hover:text-brand-primary font-medium">Back</button>
                    <button 
                      type="submit" 
                      className="bg-brand-primary text-white px-8 py-4 rounded-full font-bold hover:bg-brand-primary-light transition-colors flex items-center gap-2"
                    >
                      Confirm Booking <CheckCircle2 className="w-5 h-5" />
                    </button>
                  </div>
                </form>
              </div>
            )}

          </div>
        </div>
      </div>
    </div>
  );
}
