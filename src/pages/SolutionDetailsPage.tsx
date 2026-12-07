import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, CheckCircle2, Gift, X } from 'lucide-react';
import content from '../tier3-content/content.json';
import SEO from '../components/SEO';

interface OutcomePoint {
  title: string;
  detail: string;
}

interface SoftwareDetailSpec {
  id: string;
  badge: string;
  name: string;
  subtitle: string;
  overview: string;
  imageUrl: string;
  imageAlt: string;
  highlights: { title: string; detail: string }[];
  growthOutcomes: OutcomePoint[];
}

const SOFTWARE_DETAILS: Record<string, SoftwareDetailSpec> = {
  'patient-experience': {
    id: 'patient-experience',
    badge: 'Digital AI Solution 01 · Clinics & Outpatient Care',
    name: 'Patient Experience',
    subtitle: 'Digital Front Office, OP Desk & Sakhi AI',
    overview:
      'Brings calm, responsive coordination to outpatient care—unifying paperless front-desk queues with 24/7 WhatsApp booking and safe post-visit guidance.',
    imageUrl: '/solutions/patient_experience_reception.jpg',
    imageAlt: 'Clinic front desk team welcoming a patient',
    highlights: [
      {
        title: 'Paperless OP Queue & Check-In',
        detail: 'Instant digital registration and live token updates keep reception desks organized.',
      },
      {
        title: 'Automated WhatsApp Care Loop',
        detail: 'Sends booking confirmations, visit reminders, and digital prescriptions automatically.',
      },
      {
        title: 'Guided 24/7 Patient Help',
        detail: 'Sakhi AI answers everyday pre-visit questions while keeping doctor prescriptions unchanged.',
      },
      {
        title: 'Immediate Clinical Escalation',
        detail: 'Flags urgent patient symptoms straight to clinic nurses or doctors for timely care.',
      },
    ],
    growthOutcomes: [
      {
        title: 'Captures Enquiries Around the Clock',
        detail: 'Responds to patient questions immediately instead of losing bookings to busy clinic lines.',
      },
      {
        title: 'Keeps Consultation Schedules Full',
        detail: 'Timely WhatsApp reminders and quick rescheduling cut down missed appointments and empty slots.',
      },
      {
        title: 'Strengthens Returning Patient Trust',
        detail: 'Consistent post-consultation follow-ups help patients complete care plans and return with confidence.',
      },
      {
        title: 'Scales Outpatient Volume Smoothly',
        detail: 'Lets front-desk teams support higher daily patient footfall without manual calling overhead.',
      },
    ],
  },
  'field-sales-operations': {
    id: 'field-sales-operations',
    badge: 'Digital AI Solution 02 · Field Teams & Workforce',
    name: 'Field Sales Operation Software',
    subtitle: 'HRMS, GPS Geo-Tagging & Sales Central AI',
    overview:
      'Connects daily attendance, verified hospital and clinic field visits, automated payroll, and pre-visit AI briefings inside one accountable platform.',
    imageUrl: '/images/images/field_sales_management.jpg',
    imageAlt: 'Field team representative planning hospital visits on a tablet',
    highlights: [
      {
        title: 'Unified Attendance & Payroll',
        detail: 'Tracks shifts, leaves, and monthly payroll calculations without spreadsheet reconciliation.',
      },
      {
        title: 'Verified Field Visit Check-Ins',
        detail: 'Captures GPS and photo check-ins across doctor meetings, hospital visits, and camps.',
      },
      {
        title: '30-Second AI Pre-Visit Briefs',
        detail: 'Sales Central prepares concise context before every doctor or partner meeting.',
      },
      {
        title: 'Role-Locked Data Privacy',
        detail: 'Keeps branch-specific pricing and terms visible only to authorized staff.',
      },
    ],
    growthOutcomes: [
      {
        title: 'More Productive Doctor & Hospital Visits',
        detail: 'Field reps step into every conversation well-prepared with relevant context and clear next steps.',
      },
      {
        title: 'Zero Dropped Partner Opportunities',
        detail: 'Every qualified clinic or diagnostic prospect flows cleanly into an organized onboarding pipeline.',
      },
      {
        title: 'Clear Daily Territory Coverage',
        detail: 'Live route visibility helps managers support active territories and cut wasted travel time.',
      },
      {
        title: 'Faster, Error-Free Payroll Cycles',
        detail: 'Verified field attendance connects directly to payroll while protecting branch commercial rules.',
      },
    ],
  },
  lims: {
    id: 'lims',
    badge: 'Digital AI Solution 03 · Diagnostic Laboratories',
    name: 'LIMS',
    subtitle: 'DLabs — Clinical Pathology & Lab Management',
    overview:
      'Modernizes diagnostic laboratories from fast walk-in check-in and barcoded specimen tracking to abnormal value flagging and automated B2B settlement.',
    imageUrl: '/solutions/lims.png',
    imageAlt: 'Clinical pathology laboratory analyzers and workspace',
    highlights: [
      {
        title: 'Rapid Walk-In & Repeat Lookup',
        detail: 'Loads returning patient profiles in seconds via phone number or ID at the desk.',
      },
      {
        title: 'Barcoded Sample Traceability',
        detail: 'Tracks every vial from collection to sign-off with standardized quality checks.',
      },
      {
        title: 'Automatic Abnormal Value Alerts',
        detail: 'Highlights critical test values in red immediately so urgent findings are never missed.',
      },
      {
        title: 'Multi-Language & B2B Ready',
        detail: 'Handles corporate partner pricing and billing cleanly across English, Telugu, and Hindi.',
      },
    ],
    growthOutcomes: [
      {
        title: 'Accurate Walk-In & B2B Billing',
        detail: 'Automated corporate pricing and due tracking eliminate manual calculation mistakes.',
      },
      {
        title: 'Higher Daily Sample Capacity',
        detail: 'Fast registration and barcode workflows let labs process more samples without desk bottlenecks.',
      },
      {
        title: 'Lasting Doctor & Partner Confidence',
        detail: 'Quicker report turnaround and automated safety alerts make physicians trust your lab first.',
      },
      {
        title: 'Real-Time Settlement Visibility',
        detail: 'Live summaries of daily collections, cash/UPI dues, and partner balances keep accounts clear.',
      },
    ],
  },
};

/* ---------------- Legacy interactive workflow helpers preserved for old /solutions/:id routes ---------------- */

const stepDetailsMap: Record<string, { image: string; title: string; desc: string }> = {
  "build visibility": {
    image: "/solutions/build_visibility_workflow_1789037209416.jpg",
    title: "1. Build Visibility",
    desc: "Optimizing Google Business Profile & local search so your clinic ranks #1 on Google Maps and captures nearby patient searches."
  },
  "generate enquiries": {
    image: "/solutions/generate_enquiries_workflow_1789037234965.jpg",
    title: "2. Generate Enquiries",
    desc: "Deploying conversion-focused responsive websites and smart enquiry forms that turn site traffic into booked patient appointments."
  },
  "automate engagement": {
    image: "/solutions/automate_engagement_workflow_1789037250563.jpg",
    title: "3. Automate Engagement",
    desc: "Automating 24/7 patient communication on WhatsApp for instant booking confirmations, lab report delivery, and treatment updates."
  },
  "booked": {
    image: "/solutions/patient_booking_workflow_1789037263660.jpg",
    title: "1. Patient Booking",
    desc: "Patient completes online registration or telephone booking, selecting preferred doctor and OPD time slot."
  },
  "arrived": {
    image: "/solutions/reception_checkin_workflow_1789037344684.jpg",
    title: "2. Reception Check-In",
    desc: "Patient arrives at the clinic desk and receives a digital OPD token number instantly."
  },
  "waiting": {
    image: "/solutions/live_queue_tracking_workflow_1789037361298.jpg",
    title: "3. Live Queue Tracking",
    desc: "Real-time queue status updates on waiting room monitors and patient mobile screens in real time."
  },
  "called": {
    image: "/solutions/doctor_room_alert_workflow_1789037382256.jpg",
    title: "4. Doctor Room Alert",
    desc: "Doctor triggers one-click token call notifying the patient to enter the consultation room."
  },
  "in consultation": {
    image: "/solutions/digital_consultation_workflow_1789037639338.jpg",
    title: "5. Digital Consultation & Rx",
    desc: "Doctor inputs clinical notes, records patient vitals, and generates instant digital prescriptions."
  },
  "completed": {
    image: "/solutions/post_care_reports_workflow_1789037767522.jpg",
    title: "6. Post-Care & Reports",
    desc: "Consultation closes, digital prescription is sent to WhatsApp, and automated post-care follow-up begins."
  },
};

const InteractiveWorkflowSteps = ({ rawSteps, label }: { rawSteps: string; label: string }) => {
  const steps = rawSteps.replace(/\.$/, '').split(' → ');
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  const getStepData = (stepText: string, index: number) => {
    const key = stepText.toLowerCase().trim();
    if (stepDetailsMap[key]) {
      return stepDetailsMap[key];
    }
    return {
      image: "/solutions/dfo.png",
      title: `Step ${index + 1}: ${stepText}`,
      desc: `Visual process breakdown for ${stepText}.`
    };
  };

  if (steps.length === 1) {
    return (
      <div className="mt-4 pt-5 border-t border-[#0f3d32]/10">
        <strong className="block text-xs uppercase tracking-wider text-[#0f3d32]/70 font-bold mb-2">{label}</strong>
        <p className="text-[#0f3d32] font-bold text-sm sm:text-base leading-relaxed">{steps[0]}</p>
      </div>
    );
  }

  return (
    <div className="mt-4 pt-5 border-t border-[#0f3d32]/10" onMouseLeave={() => setActiveIdx(null)}>
      <div className="flex items-center justify-between mb-8">
        <strong className="block text-xs uppercase tracking-wider text-[#0f3d32]/70 font-bold">{label}</strong>
        <span className="text-[10px] sm:text-xs text-[#0f3d32] font-bold bg-[#4ABFB0]/20 border border-[#4ABFB0]/40 px-2.5 py-1 rounded-full shadow-xs">
          Tap a step to view details
        </span>
      </div>

      <div className="relative mb-2">
        <div className="absolute top-4 left-6 right-6 h-0.5 bg-[#4ABFB0]/40 hidden sm:block" />
        <div className="absolute top-4 bottom-4 left-4 w-0.5 bg-[#4ABFB0]/40 sm:hidden" />

        <div className="flex flex-col sm:flex-row justify-between gap-6 sm:gap-2 relative z-10">
          {steps.map((step: string, i: number) => {
            const isActive = activeIdx === i;
            const stepData = getStepData(step, i);

            return (
              <div key={i} className="relative flex-1 group" onMouseEnter={() => setActiveIdx(i)}>
                <button
                  type="button"
                  onClick={() => setActiveIdx(isActive ? null : i)}
                  className="flex sm:flex-col items-center gap-4 sm:gap-3 w-full cursor-pointer text-left sm:text-center focus:outline-none"
                >
                  <div
                    className={`w-8 h-8 rounded-full border-2 flex items-center justify-center text-xs font-extrabold shadow-md transition-all duration-300 shrink-0 relative z-10 ${
                      isActive
                        ? 'bg-[#0f3d32] border-[#4ABFB0] text-white scale-110 ring-4 ring-[#4ABFB0]/30 shadow-lg'
                        : 'bg-white border-[#4ABFB0] text-[#0f3d32] hover:bg-[#4ABFB0] hover:text-white hover:scale-105'
                    }`}
                  >
                    {i + 1}
                  </div>
                  <span className={`text-[11px] uppercase tracking-wider font-extrabold transition-colors leading-tight ${
                    isActive ? 'text-[#0f3d32] scale-105' : 'text-[#0f3d32]/70 group-hover:text-[#0f3d32]'
                  }`}>
                    {step}
                  </span>
                </button>

                <AnimatePresence>
                  {isActive && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      transition={{ duration: 0.2 }}
                      className={`hidden sm:block absolute bottom-full mb-4 w-[280px] bg-white border border-[#0f3d32]/10 rounded-2xl p-3 shadow-2xl z-[100] pointer-events-none ${
                        i === 0 ? 'left-0' : i === steps.length - 1 ? 'right-0' : 'left-1/2 -translate-x-1/2'
                      }`}
                    >
                      <div className="w-full h-36 rounded-lg overflow-hidden border border-[#0f3d32]/5 mb-3 bg-slate-50 relative">
                        <img src={stepData.image} alt={stepData.title} className="w-full h-full object-cover" />
                      </div>
                      <div className="text-left px-1">
                        <h5 className="font-bold text-[#0f3d32] text-sm mb-1 leading-snug">{stepData.title}</h5>
                        <p className="text-[11px] text-[#0f3d32]/80 leading-relaxed font-medium">{stepData.desc}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

/* ---------------- Dedicated Product Detail Page ---------------- */

const SoftwareProductView = ({ spec }: { spec: SoftwareDetailSpec }) => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#F3F8F6] text-[#11231E] pt-8 sm:pt-10 pb-16 px-5 sm:px-8">
      <SEO title={spec.name} description={spec.overview} />
      <div className="max-w-6xl mx-auto">
        {/* Clean Top Navigation Strip */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-10 border-b border-[#11231E]/10">
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#11231E] text-white text-sm font-semibold hover:bg-[#0F7C6E] transition-colors"
          >
            Request Demo
            <ArrowRight className="w-4 h-4" />
          </Link>

          <button
            type="button"
            onClick={() => navigate('/#products')}
            aria-label="Close and return to solutions"
            className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white border border-[#11231E]/15 text-[#11231E] hover:bg-[#11231E] hover:text-white transition-colors cursor-pointer shadow-xs"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Open Split Hero — Editorial Flow, No Outer Box */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center pb-14">
          <div className="lg:col-span-6 space-y-4">
            <p className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#0F7C6E] font-semibold">
              {spec.badge}
            </p>
            <h1
              className="text-4xl sm:text-5xl lg:text-[54px] font-normal text-[#11231E] leading-[1.06] tracking-[-0.025em]"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              {spec.name}
            </h1>
            <p className="text-base sm:text-lg font-medium text-[#0F7C6E]">{spec.subtitle}</p>
            <p className="text-base text-[#4B635B] leading-relaxed max-w-xl pt-1">{spec.overview}</p>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-[26px] shadow-[0_28px_65px_-28px_rgba(12,31,27,0.32)] aspect-[4/3]">
              <img
                src={spec.imageUrl}
                alt={spec.imageAlt}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Open Two-Column Editorial Details — Hairlines Instead of Boxes */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 pt-12 border-t border-[#11231E]/12">
          <div>
            <p className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#718A81] font-semibold mb-2">
              Core Capabilities
            </p>
            <h2
              className="text-2xl sm:text-3xl font-normal text-[#11231E] mb-6"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              Built for Everyday Operations
            </h2>
            <div className="divide-y divide-[#11231E]/10">
              {spec.highlights.map((item, idx) => (
                <div key={item.title} className="py-4 first:pt-0 flex items-start gap-4">
                  <span className="text-xs font-mono font-semibold text-[#0F7C6E] pt-1">
                    0{idx + 1}
                  </span>
                  <div>
                    <h3 className="text-base font-semibold text-[#11231E]" style={{ fontFamily: "'Inter Tight', sans-serif" }}>
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#4B635B] leading-relaxed mt-1">{item.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <p className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#718A81] font-semibold mb-2">
              Practical Impact
            </p>
            <h2
              className="text-2xl sm:text-3xl font-normal text-[#11231E] mb-6"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              How It Supports Practice Growth
            </h2>
            <div className="border-l-2 border-[#0F7C6E]/35 pl-6 space-y-6">
              {spec.growthOutcomes.map((item) => (
                <div key={item.title}>
                  <h3 className="text-base font-semibold text-[#11231E]" style={{ fontFamily: "'Inter Tight', sans-serif" }}>
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#4B635B] leading-relaxed mt-1">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

interface LegacySubsection {
  title: string;
  whatItIs: string | string[];
}

interface LegacyOffering {
  id: string;
  title: string;
  description: string | string[];
  specialOffer?: string;
  subsections?: LegacySubsection[];
  workflow?: string;
  mainValue?: string;
}

const SolutionDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [activeSubsectionIdx, setActiveSubsectionIdx] = useState(0);

  const softwareSpec = id ? SOFTWARE_DETAILS[id] : undefined;
  const legacyItems = content.coreSolutions.items as unknown as LegacyOffering[];
  const legacyOffering: LegacyOffering | null = !softwareSpec
    ? legacyItems.find((item) => item.id === id) ?? null
    : null;

  useEffect(() => {
    window.scrollTo(0, 0);
    if (!softwareSpec && !legacyOffering) {
      navigate('/');
    }
  }, [softwareSpec, legacyOffering, navigate]);

  useEffect(() => {
    document.body.style.overflow = '';
    return () => {
      document.body.style.overflow = '';
    };
  }, []);

  if (softwareSpec) {
    return <SoftwareProductView spec={softwareSpec} />;
  }

  if (!legacyOffering) return null;

  return (
    <div className="min-h-screen bg-[#CFE8E5] pt-24 pb-16 relative">
      <button
        onClick={() => navigate('/#products')}
        className="absolute top-6 md:top-8 left-4 md:left-6 lg:left-8 inline-flex items-center gap-2 text-[#0f3d32]/80 hover:text-[#0f3d32] font-bold text-base md:text-lg transition-all duration-300 z-50 bg-[#CFE8E5]/80 hover:bg-[#CFE8E5] backdrop-blur-md px-4 py-2 md:px-5 md:py-2.5 rounded-full shadow-[0_4px_12px_rgba(15,61,50,0.08)] border border-[#0f3d32]/5 hover:-translate-x-1"
      >
        <ArrowLeft className="w-5 h-5 md:w-6 md:h-6" strokeWidth={2.5} />
        Back
      </button>

      <div className="w-full max-w-[1600px] mx-auto px-4 md:px-8 lg:px-12 xl:px-16 relative z-10 pt-8 md:pt-4">
        <div className="rounded-[32px] overflow-hidden bg-white/40 backdrop-blur-sm border border-[#0f3d32]/10 shadow-[0_8px_40px_rgba(15,61,50,0.08)] relative">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#0f3d32] to-[#4ABFB0]" />

          <div className="px-6 py-3.5 md:px-10 md:py-4 border-b border-[#0f3d32]/10 bg-transparent relative z-10">
            <h1 className="text-xl md:text-2xl font-bold text-[#0f3d32] tracking-tight" style={{ fontFamily: "'Playfair Display', serif" }}>
              {legacyOffering.title}
            </h1>
          </div>

          <div className="px-6 py-4 md:px-10 md:py-6">
            <div className="space-y-4 md:space-y-6 text-[#0f3d32]">
              {legacyOffering.specialOffer && (
                <div className="relative mb-8 w-fit max-w-full mx-auto">
                  <div className="bg-[#0f3d32] text-white rounded-full px-5 py-3 flex items-center gap-3 shadow-lg">
                    <Gift className="w-5 h-5 text-[#F3E5AB]" />
                    <p className="font-bold text-sm">
                      {legacyOffering.specialOffer.replace('Special Bonus: ', '').toUpperCase()}
                    </p>
                  </div>
                </div>
              )}

              <div className="mb-2 md:mb-3">
                <div className="flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-3 mb-2">
                  <h4 className="text-base md:text-lg font-bold text-[#0f3d32] shrink-0 whitespace-nowrap">Core Idea :</h4>
                  <div className="flex-1">
                    <p className="text-[#0f3d32]/90 leading-relaxed text-base md:text-lg font-normal">
                      {Array.isArray(legacyOffering.description) ? legacyOffering.description.join(' ') : legacyOffering.description}
                    </p>
                  </div>
                </div>
              </div>

              {legacyOffering.subsections && (
                <div className="mt-4 pt-4 border-t border-[#0f3d32]/10">
                  <h4 className="text-base md:text-lg font-bold mb-3 text-[#0f3d32]">We Deliver</h4>
                  <div className="flex flex-col gap-3 w-full items-stretch">
                    <div className="w-full flex flex-row flex-wrap gap-3 relative pb-2 md:pb-4">
                      {legacyOffering.subsections.map((sub: LegacySubsection, i: number) => {
                        const isActive = activeSubsectionIdx === i;
                        return (
                          <button
                            key={i}
                            type="button"
                            onClick={() => setActiveSubsectionIdx(i)}
                            className={`group relative text-left p-4 md:px-5 md:py-4 rounded-xl transition-all duration-300 border overflow-hidden shrink-0 flex-1 min-w-[180px] md:min-w-[200px] select-none cursor-pointer ${
                              isActive
                                ? 'bg-[#0f3d32] border-[#0f3d32] -translate-y-1 shadow-lg shadow-[#0f3d32]/10'
                                : 'bg-white/40 backdrop-blur-sm border-[#0f3d32]/10 hover:bg-white/70'
                            }`}
                          >
                            <div className="relative z-10 flex items-center gap-3">
                              <CheckCircle2 className={`w-5 h-5 shrink-0 ${isActive ? 'text-[#4ABFB0]' : 'text-[#4ABFB0]/70'}`} />
                              <h5 className={`font-bold text-sm md:text-base ${isActive ? 'text-white' : 'text-[#0f3d32]'}`}>
                                {sub.title}
                              </h5>
                            </div>
                          </button>
                        );
                      })}
                    </div>

                    {legacyOffering.subsections[activeSubsectionIdx] && (
                      <div className="w-full bg-white/40 backdrop-blur-sm rounded-[24px] border border-[#0f3d32]/10 p-6 md:p-8">
                        <h4 className="text-lg md:text-xl font-bold text-[#0f3d32] mb-3">
                          {legacyOffering.subsections[activeSubsectionIdx].title}
                        </h4>
                        {Array.isArray(legacyOffering.subsections[activeSubsectionIdx].whatItIs) ? (
                          <ul className="space-y-2.5">
                            {legacyOffering.subsections[activeSubsectionIdx].whatItIs.map((point: string, pIdx: number) => (
                              <li key={pIdx} className="flex items-start gap-3 text-sm md:text-base text-[#0f3d32]/90">
                                <span className="text-[#4ABFB0] mt-0.5 text-lg leading-none">•</span>
                                <span>{point}</span>
                              </li>
                            ))}
                          </ul>
                        ) : (
                          <p className="text-sm md:text-base text-[#0f3d32]/90">
                            {legacyOffering.subsections[activeSubsectionIdx].whatItIs}
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              )}

              {legacyOffering.workflow && <InteractiveWorkflowSteps rawSteps={legacyOffering.workflow} label="Patient Workflow" />}
              {legacyOffering.mainValue && <InteractiveWorkflowSteps rawSteps={legacyOffering.mainValue} label="The Bottom Line" />}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SolutionDetailsPage;
