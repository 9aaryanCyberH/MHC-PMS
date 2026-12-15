import React, { useState, useEffect } from 'react';
import { 
  Calendar, 
  Clock, 
  User, 
  Stethoscope, 
  CheckCircle2, 
  AlertCircle, 
  FileText, 
  MapPin, 
  Building2, 
  ArrowRight, 
  Printer, 
  Share2,
  Sparkles,
  X,
  QrCode,
  Smartphone,
  ShieldCheck,
  Loader2,
  IndianRupee
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { useApp } from '../../context/AppContext';
import { Badge } from '../common/Badge';

export const BookAppointmentModal = ({ isOpen, onClose, initialData }) => {
  const { doctors, bookNewAppointment, setActiveTab } = useApp();

  const [step, setStep] = useState('form'); // 'form' | 'summary' | 'confirmed'
  const [doctorId, setDoctorId] = useState(initialData?.doctorId || 'DOC-001');
  const [date, setDate] = useState(initialData?.date || '2026-09-18');
  const [time, setTime] = useState(initialData?.time || '10:00 AM');
  const [type, setType] = useState('In-Person Clinic Consultation');
  const [reason, setReason] = useState('Routine anxiety & mood management follow-up');
  const [confirmedData, setConfirmedData] = useState(null);

  // Simulated UPI Payment Pop-out State
  const [showUpiPopup, setShowUpiPopup] = useState(false);
  const [upiTab, setUpiTab] = useState('qr'); // 'qr' | 'id'
  const [selectedUpiApp, setSelectedUpiApp] = useState('Google Pay');
  const [upiId, setUpiId] = useState('aaryan.kumar@okaxis');
  const [isProcessingUpi, setIsProcessingUpi] = useState(false);
  const [upiError, setUpiError] = useState('');

  useEffect(() => {
    setShowUpiPopup(false);
    setIsProcessingUpi(false);
    setUpiError('');
    if (initialData) {
      if (initialData.doctorId) setDoctorId(initialData.doctorId);
      if (initialData.date) setDate(initialData.date);
      if (initialData.time) setTime(initialData.time);
      if (initialData.slotPeriod) {
        setStep('summary');
      } else {
        setStep('form');
      }
    }
  }, [initialData, isOpen]);

  if (!isOpen) return null;

  const currentDoctor = doctors.find(d => d.id === doctorId) || doctors[0];

  const handleProceedToSummary = (e) => {
    e.preventDefault();
    setStep('summary');
  };

  const handleConfirmAppointment = (paymentRef = null) => {
    const formattedDate = new Date(date).toLocaleDateString('en-US', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });

    const newApt = bookNewAppointment({
      doctorId: currentDoctor.id,
      doctorName: currentDoctor.name,
      doctorSpeciality: currentDoctor.speciality,
      doctorAvatar: currentDoctor.avatar,
      date: date,
      displayDate: formattedDate,
      time: time,
      type: 'In-Person Clinic Consultation',
      location: currentDoctor.roomNumber,
      reason: reason,
      fee: currentDoctor.consultationFee,
      paymentStatus: 'Paid',
      paymentMode: upiTab === 'id' ? `UPI (${upiId})` : `UPI (${selectedUpiApp})`,
      paymentRef: paymentRef || `UPI-SIM-${Math.floor(100000 + Math.random() * 899999)}`
    });

    setConfirmedData(newApt);
    setShowUpiPopup(false);
    setIsProcessingUpi(false);
    setStep('confirmed');

    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch (err) {
      // safe fallback
    }
  };

  const handleSimulateUpiPay = () => {
    if (upiTab === 'id' && (!upiId.trim() || !upiId.includes('@'))) {
      setUpiError('Please enter a valid demo UPI ID (e.g. name@okaxis)');
      return;
    }
    setUpiError('');
    setIsProcessingUpi(true);
    const simRef = `UPI-SIM-${Math.floor(100000 + Math.random() * 899999)}`;
    setTimeout(() => {
      handleConfirmAppointment(simRef);
    }, 1250);
  };

  const handleViewAppointment = () => {
    onClose();
    setActiveTab('appointments');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div 
        className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity"
        onClick={step === 'confirmed' ? handleViewAppointment : onClose}
      />

      <div className="flex min-h-full items-center justify-center p-4 text-center sm:p-0">
        <div 
          className="relative transform overflow-hidden rounded-3xl bg-white text-left shadow-2xl transition-all w-full max-w-xl my-8 border border-slate-100"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4 bg-slate-50/80">
            <div>
              <div className="flex items-center gap-2">
                <Badge variant="primary" className="text-[10px]">New Appointment</Badge>
                <span className="text-xs text-slate-400">Patient Portal</span>
              </div>
              <h3 className="text-base font-bold text-slate-900 mt-0.5">
                {step === 'form' && 'Schedule Appointment'}
                {step === 'summary' && 'Confirm Appointment Details'}
                {step === 'confirmed' && '✓ Appointment Confirmed'}
              </h3>
            </div>
            <button
              onClick={step === 'confirmed' ? handleViewAppointment : onClose}
              className="rounded-xl p-1.5 text-slate-400 hover:bg-slate-200 hover:text-slate-600 transition cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Modal Body */}
          <div className="p-6">
            {/* ----------------- STEP 1: FORM ----------------- */}
            {step === 'form' && (
              <form onSubmit={handleProceedToSummary} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Doctor & Speciality</label>
                  <select
                    value={doctorId}
                    onChange={(e) => setDoctorId(e.target.value)}
                    className="w-full px-3 py-2.5 bg-slate-50 text-xs rounded-xl border border-slate-300 focus:ring-2 focus:ring-amber-400 focus:border-amber-400 outline-none"
                  >
                    {doctors.map(d => (
                      <option key={d.id} value={d.id}>{d.name} ({d.speciality})</option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Date</label>
                    <input
                      type="date"
                      value={date}
                      min="2026-09-13"
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 focus:ring-2 focus:ring-amber-400 focus:border-amber-400 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Time Slot</label>
                    <input
                      type="text"
                      value={time}
                      onChange={(e) => setTime(e.target.value)}
                      placeholder="e.g. 10:00 AM"
                      className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 focus:ring-2 focus:ring-amber-400 focus:border-amber-400 outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Consultation Mode</label>
                  <div className="p-3 rounded-xl border bg-amber-50/80 border-amber-400 text-amber-950 flex items-center justify-between">
                    <div className="flex items-center gap-2 text-xs font-bold">
                      <Building2 className="w-4 h-4 text-amber-600 flex-shrink-0" />
                      <span>In-Person Outpatient Clinic Visit</span>
                    </div>
                    <span className="text-[10px] font-bold text-amber-800 bg-amber-100 px-2 py-0.5 rounded-full border border-amber-300">
                      Hospital OPD Suite
                    </span>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Chief Concern / Clinical Reason</label>
                  <textarea
                    rows={2}
                    value={reason}
                    onChange={(e) => setReason(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 focus:ring-2 focus:ring-amber-400 focus:border-amber-400 outline-none"
                    placeholder="Brief description of symptoms or consultation goal..."
                  />
                </div>

                <div className="pt-3 border-t border-slate-100 flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-4 py-2 text-xs text-slate-600 hover:bg-slate-100 rounded-xl cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 text-xs font-bold text-slate-950 bg-amber-400 hover:bg-amber-300 rounded-xl shadow-md shadow-amber-400/20 transition cursor-pointer"
                  >
                    Review Summary
                  </button>
                </div>
              </form>
            )}

            {/* ----------------- STEP 2: SUMMARY ----------------- */}
            {step === 'summary' && (
              <div className="space-y-4">
                <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200/80">
                  <h4 className="text-xs font-bold text-amber-950 uppercase tracking-wider mb-3">
                    Appointment Booking Summary
                  </h4>

                  <div className="space-y-2.5 text-xs text-slate-800">
                    <div className="flex justify-between py-1 border-b border-amber-200/60">
                      <span className="text-slate-500 font-medium">Doctor:</span>
                      <span className="font-bold text-slate-900">{currentDoctor.name}</span>
                    </div>
                    <div className="flex justify-between py-1 border-b border-amber-200/60">
                      <span className="text-slate-500 font-medium">Speciality:</span>
                      <span className="font-semibold text-amber-900">{currentDoctor.speciality}</span>
                    </div>
                    <div className="flex justify-between py-1 border-b border-amber-200/60">
                      <span className="text-slate-500 font-medium">Date:</span>
                      <span className="font-bold text-slate-900">
                        {new Date(date).toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' })}
                      </span>
                    </div>
                    <div className="flex justify-between py-1 border-b border-amber-200/60">
                      <span className="text-slate-500 font-medium">Time:</span>
                      <span className="font-bold text-amber-900 bg-amber-100/90 px-2 py-0.5 rounded">
                        {time}
                      </span>
                    </div>
                    <div className="flex justify-between py-1 border-b border-amber-200/60">
                      <span className="text-slate-500 font-medium">Mode:</span>
                      <span className="font-semibold text-slate-900">{type}</span>
                    </div>
                    <div className="flex justify-between py-1 border-b border-amber-200/60">
                      <span className="text-slate-500 font-medium">Room / Location:</span>
                      <span className="font-semibold text-slate-900">{currentDoctor.roomNumber}</span>
                    </div>
                    <div className="flex justify-between py-1 pt-2">
                      <span className="text-slate-500 font-medium">Consultation Fee:</span>
                      <span className="font-extrabold text-amber-950 text-sm">₹{currentDoctor.consultationFee}</span>
                    </div>
                  </div>
                </div>

                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/70 text-xs">
                  <span className="text-slate-500 text-[11px] block">Reason for visit:</span>
                  <p className="text-slate-800 italic mt-0.5">"{reason}"</p>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => setStep('form')}
                    className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl cursor-pointer"
                  >
                    Edit Details
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setUpiError('');
                      setShowUpiPopup(true);
                    }}
                    className="flex items-center gap-2 px-6 py-2.5 text-xs font-bold text-slate-950 bg-amber-400 hover:bg-amber-300 rounded-xl shadow-md shadow-amber-400/20 transition cursor-pointer"
                  >
                    <IndianRupee className="w-4 h-4" />
                    <span>Proceed to Pay ₹{currentDoctor.consultationFee}</span>
                  </button>
                </div>
              </div>
            )}

            {/* ----------------- STEP 3: CONFIRMED ----------------- */}
            {step === 'confirmed' && confirmedData && (
              <div className="text-center space-y-4 animate-in zoom-in-95 duration-200">
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-inner">
                  <CheckCircle2 className="w-10 h-10" />
                </div>

                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                    Booking Confirmed
                  </span>
                  <h3 className="text-xl font-extrabold text-slate-900 mt-2">
                    ✓ Appointment Confirmed
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">
                    Your appointment has been recorded in Aarogyam and synced with the clinical calendar.
                  </p>
                </div>

                {/* Confirmed Details Card */}
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 text-left text-xs space-y-2">
                  <div className="flex justify-between items-center py-1 border-b border-slate-200/60">
                    <span className="text-slate-500">Appointment ID:</span>
                    <span className="font-mono font-bold text-amber-900 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                      {confirmedData.id}
                    </span>
                  </div>
                  <div className="flex justify-between items-center py-1 border-b border-slate-200/60">
                    <span className="text-slate-500">Doctor:</span>
                    <span className="font-bold text-slate-900">{confirmedData.doctorName}</span>
                  </div>
                  <div className="flex justify-between items-center py-1 border-b border-slate-200/60">
                    <span className="text-slate-500">Date:</span>
                    <span className="font-semibold text-slate-900">{confirmedData.displayDate}</span>
                  </div>
                  <div className="flex justify-between items-center py-1 border-b border-slate-200/60">
                    <span className="text-slate-500">Time:</span>
                    <span className="font-semibold text-amber-700">{confirmedData.time}</span>
                  </div>
                  <div className="flex justify-between items-center py-1 border-b border-slate-200/60">
                    <span className="text-slate-500">Status:</span>
                    <Badge variant="success">Upcoming</Badge>
                  </div>
                  <div className="flex justify-between items-center py-1 border-b border-slate-200/60">
                    <span className="text-slate-500">Location:</span>
                    <span className="font-medium text-slate-800">{confirmedData.location}</span>
                  </div>
                  {confirmedData.paymentRef && (
                    <div className="flex justify-between items-center pt-1">
                      <span className="text-slate-500">UPI Payment Ref:</span>
                      <span className="font-mono font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                        {confirmedData.paymentRef} • Paid
                      </span>
                    </div>
                  )}
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={handleViewAppointment}
                    className="w-full py-2.5 px-4 text-xs font-bold text-slate-950 bg-amber-400 hover:bg-amber-300 rounded-xl shadow-md shadow-amber-400/20 transition cursor-pointer"
                  >
                    View in My Appointments
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* MEDIUM POP-OUT WINDOW: SIMULATED UPI PAYMENT GATEWAY                      */}
      {/* ========================================================================= */}
      {showUpiPopup && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-950/65 backdrop-blur-md animate-in fade-in duration-150"
          onClick={() => !isProcessingUpi && setShowUpiPopup(false)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="upi-payment-title"
        >
          <div
            className="bg-white rounded-3xl max-w-md w-full shadow-2xl border border-slate-200 overflow-hidden text-xs"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top UPI Merchant Banner */}
            <div className="bg-slate-950 text-white px-5 py-4 flex items-center justify-between">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider text-amber-300">
                  Aarogyam UPI Checkout
                </p>
                <h4 id="upi-payment-title" className="text-sm font-extrabold mt-0.5">
                  {currentDoctor.name} • OPD Fee
                </h4>
              </div>
              <div className="text-right">
                <span className="text-[10px] text-slate-400 block">Payable</span>
                <span className="text-lg font-black text-amber-400">₹{currentDoctor.consultationFee}</span>
              </div>
            </div>

            <div className="p-5 space-y-4">
              {/* Demo Notice */}
              <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-sky-50 border border-sky-200 text-sky-900 text-[11px] font-medium">
                <ShieldCheck className="w-4 h-4 text-sky-600 shrink-0" />
                <span>Simulated UPI payment window — no real money will be charged.</span>
              </div>

              {/* Payment Method Tabs */}
              <div className="grid grid-cols-2 gap-2 p-1 bg-slate-100 rounded-xl">
                <button
                  type="button"
                  disabled={isProcessingUpi}
                  onClick={() => {
                    setUpiTab('qr');
                    setUpiError('');
                  }}
                  className={`py-2 px-3 rounded-lg font-bold flex items-center justify-center gap-1.5 transition cursor-pointer ${
                    upiTab === 'qr' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  <QrCode className="w-3.5 h-3.5" />
                  <span>Scan QR / App</span>
                </button>
                <button
                  type="button"
                  disabled={isProcessingUpi}
                  onClick={() => {
                    setUpiTab('id');
                    setUpiError('');
                  }}
                  className={`py-2 px-3 rounded-lg font-bold flex items-center justify-center gap-1.5 transition cursor-pointer ${
                    upiTab === 'id' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  <Smartphone className="w-3.5 h-3.5" />
                  <span>Enter UPI ID</span>
                </button>
              </div>

              {upiTab === 'qr' ? (
                <div className="space-y-3 text-center">
                  {/* Simulated QR Code */}
                  <div className="inline-flex flex-col items-center p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
                    <svg viewBox="0 0 100 100" className="w-28 h-28 text-slate-900" aria-label="Simulated UPI QR Code">
                      <rect x="4" y="4" width="28" height="28" rx="4" fill="none" stroke="currentColor" strokeWidth="6" />
                      <rect x="12" y="12" width="12" height="12" rx="2" fill="currentColor" />
                      <rect x="68" y="4" width="28" height="28" rx="4" fill="none" stroke="currentColor" strokeWidth="6" />
                      <rect x="76" y="12" width="12" height="12" rx="2" fill="currentColor" />
                      <rect x="4" y="68" width="28" height="28" rx="4" fill="none" stroke="currentColor" strokeWidth="6" />
                      <rect x="12" y="76" width="12" height="12" rx="2" fill="currentColor" />
                      <rect x="42" y="10" width="8" height="8" fill="currentColor" />
                      <rect x="54" y="18" width="8" height="8" fill="currentColor" />
                      <rect x="40" y="38" width="10" height="10" fill="currentColor" />
                      <rect x="54" y="42" width="10" height="10" fill="currentColor" />
                      <rect x="12" y="44" width="12" height="8" fill="currentColor" />
                      <rect x="74" y="46" width="14" height="8" fill="currentColor" />
                      <rect x="44" y="60" width="10" height="10" fill="currentColor" />
                      <rect x="62" y="64" width="12" height="12" fill="currentColor" />
                      <rect x="80" y="72" width="12" height="16" fill="currentColor" />
                      <rect x="44" y="80" width="14" height="10" fill="currentColor" />
                    </svg>
                    <span className="text-[10px] font-mono text-slate-500 mt-1.5">aarogyam.care@okicici</span>
                  </div>

                  {/* Quick UPI App Selector */}
                  <div className="grid grid-cols-4 gap-2">
                    {['Google Pay', 'PhonePe', 'Paytm', 'BHIM'].map(app => (
                      <button
                        key={app}
                        type="button"
                        disabled={isProcessingUpi}
                        onClick={() => setSelectedUpiApp(app)}
                        className={`py-2 px-1.5 rounded-xl border text-[11px] font-bold transition cursor-pointer ${
                          selectedUpiApp === app
                            ? 'bg-amber-50 border-amber-400 text-amber-950'
                            : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                        }`}
                      >
                        {app}
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="space-y-2.5">
                  <label className="block font-semibold text-slate-700">
                    Your UPI ID / VPA
                  </label>
                  <input
                    type="text"
                    value={upiId}
                    disabled={isProcessingUpi}
                    onChange={(e) => {
                      setUpiId(e.target.value);
                      setUpiError('');
                    }}
                    placeholder="e.g. yourname@okaxis"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 font-mono text-xs focus:ring-2 focus:ring-amber-400 focus:border-amber-400 outline-none"
                  />
                  {upiError && (
                    <p className="text-[11px] text-rose-600 font-semibold">{upiError}</p>
                  )}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {['aaryan.kumar@okaxis', 'demo.patient@ybl', 'care@paytm'].map(sample => (
                      <button
                        key={sample}
                        type="button"
                        disabled={isProcessingUpi}
                        onClick={() => {
                          setUpiId(sample);
                          setUpiError('');
                        }}
                        className="px-2 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 font-mono text-[10px] cursor-pointer"
                      >
                        {sample}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Actions */}
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                <button
                  type="button"
                  disabled={isProcessingUpi}
                  onClick={() => setShowUpiPopup(false)}
                  className="px-4 py-2.5 rounded-xl font-bold text-slate-600 hover:bg-slate-100 transition cursor-pointer disabled:opacity-50"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  disabled={isProcessingUpi}
                  onClick={handleSimulateUpiPay}
                  className="flex-1 py-2.5 px-4 rounded-xl font-extrabold text-white bg-emerald-600 hover:bg-emerald-500 transition cursor-pointer shadow-md shadow-emerald-600/20 flex items-center justify-center gap-2 disabled:opacity-75"
                >
                  {isProcessingUpi ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Verifying UPI Payment...</span>
                    </>
                  ) : (
                    <>
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Pay ₹{currentDoctor.consultationFee} (Simulate)</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
