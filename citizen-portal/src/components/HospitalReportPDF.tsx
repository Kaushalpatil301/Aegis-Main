import React from 'react';
import { ShieldAlert, Clock, Activity, FileText, AlertTriangle } from 'lucide-react';

export interface HospitalReportData {
  patient_name: string | null;
  caller_phone: string | null;
  incident_summary: string;
  presenting_complaint: string;
  suspected_diagnosis: string | null;
  severity_score: number;
  ambulance_type: string;
  estimated_arrival_minutes: number | null;
  special_preparations: string[];
  report_generated_at: string;
}

interface HospitalReportPDFProps {
  data: HospitalReportData;
  reportRef: React.RefObject<HTMLDivElement | null>;
}

export default function HospitalReportPDF({ data, reportRef }: HospitalReportPDFProps) {
  // Use absolute positioning or off-screen rendering if we don't want it visible on the page
  // But for better debuggability, we can render it inside a visually hidden container
  
  return (
    <div style={{ position: 'absolute', top: 0, left: 0, opacity: 0.01, zIndex: -100, pointerEvents: 'none' }}>
      <div 
        ref={reportRef} 
        className="bg-white p-10 font-sans text-black"
        style={{ width: '800px', border: '8px solid black' }}
      >
        {/* Header */}
        <div className="flex justify-between items-start border-b-8 border-black pb-6 mb-6">
          <div className="flex items-center gap-4">
            <div className="bg-[#ff477e] p-3 border-4 border-black">
              <ShieldAlert className="w-10 h-10 text-white" />
            </div>
            <div>
              <h1 className="text-4xl font-black uppercase tracking-tighter m-0 leading-none">AEGIS DISPATCH</h1>
              <p className="text-xl font-bold mt-1 uppercase text-gray-500">Official Admission Report</p>
            </div>
          </div>
          <div className="text-right">
            <div className="bg-black text-white px-4 py-2 font-black uppercase text-xl inline-block">
              CONFIDENTIAL
            </div>
            <p className="font-bold mt-2 text-sm">{new Date(data.report_generated_at).toLocaleString()}</p>
          </div>
        </div>

        {/* Vital Stats Grid */}
        <div className="grid grid-cols-2 gap-6 mb-6">
          {/* Patient Info */}
          <div className="bg-[#fdf274] border-4 border-black p-5 shadow-[4px_4px_0px_black]">
            <h2 className="font-black uppercase border-b-4 border-black pb-2 mb-3 flex items-center gap-2">
              <FileText className="w-5 h-5" /> Patient Details
            </h2>
            <div className="space-y-2">
              <div className="flex justify-between border-b-2 border-black border-dashed pb-1">
                <span className="font-bold uppercase text-gray-600">Name</span>
                <span className="font-black text-lg">{data.patient_name || 'Anonymous'}</span>
              </div>
              <div className="flex justify-between border-b-2 border-black border-dashed pb-1">
                <span className="font-bold uppercase text-gray-600">Contact</span>
                <span className="font-black text-lg">{data.caller_phone || 'Unknown'}</span>
              </div>
            </div>
          </div>

          {/* Dispatch Info */}
          <div className="bg-[#2dd4bf] border-4 border-black p-5 shadow-[4px_4px_0px_black]">
            <h2 className="font-black uppercase border-b-4 border-black pb-2 mb-3 flex items-center gap-2">
              <Activity className="w-5 h-5" /> Dispatch Status
            </h2>
            <div className="space-y-2">
              <div className="flex justify-between border-b-2 border-black border-dashed pb-1">
                <span className="font-bold uppercase text-gray-800">Ambulance</span>
                <span className="font-black text-lg uppercase bg-white px-2 border-2 border-black">{data.ambulance_type}</span>
              </div>
              <div className="flex justify-between border-b-2 border-black border-dashed pb-1">
                <span className="font-bold uppercase text-gray-800">ETA</span>
                <span className="font-black text-lg flex items-center gap-1">
                  <Clock className="w-4 h-4" /> {data.estimated_arrival_minutes ? `${data.estimated_arrival_minutes} MINS` : 'UNKNOWN'}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Severity */}
        <div className="flex items-center gap-4 bg-black text-white p-4 mb-6">
          <div className="bg-[#ff477e] w-16 h-16 flex items-center justify-center font-black text-3xl border-4 border-white">
            {data.severity_score}
          </div>
          <div>
            <p className="font-black text-sm uppercase text-gray-400 m-0">Triage Severity Score</p>
            <p className="font-bold text-lg m-0">
              {data.severity_score >= 8 ? "CRITICAL EMERGENCY - IMMEDIATE ACTION REQUIRED" 
               : data.severity_score >= 5 ? "URGENT MEDICAL PRIORITY" 
               : "STANDARD MEDICAL RESPONSE"}
            </p>
          </div>
        </div>

        {/* Clinical Summary */}
        <div className="bg-white border-4 border-black p-6 shadow-[8px_8px_0px_black] mb-6">
          <h2 className="text-2xl font-black uppercase mb-4 border-b-4 border-black pb-2">Clinical Brief</h2>
          
          <div className="mb-4">
            <span className="bg-black text-white px-2 py-1 font-bold text-xs uppercase mr-2 inline-block">Incident</span>
            <p className="font-bold text-lg inline">{data.incident_summary}</p>
          </div>
          
          <div className="mb-4">
            <span className="bg-black text-white px-2 py-1 font-bold text-xs uppercase mr-2 inline-block">Complaint</span>
            <p className="font-bold text-lg inline">{data.presenting_complaint}</p>
          </div>
          
          {data.suspected_diagnosis && (
            <div>
              <span className="bg-black text-white px-2 py-1 font-bold text-xs uppercase mr-2 inline-block">Suspected</span>
              <p className="font-bold text-lg inline text-red-600">{data.suspected_diagnosis}</p>
            </div>
          )}
        </div>

        {/* Preparations */}
        {data.special_preparations && data.special_preparations.length > 0 && (
          <div className="bg-[#ccfbf1] border-4 border-black p-6 mb-6">
            <h2 className="text-xl font-black uppercase mb-4 flex items-center gap-2">
              <AlertTriangle className="w-6 h-6 text-red-500" /> Required Hospital Preparations
            </h2>
            <ul className="list-disc list-inside space-y-2">
              {data.special_preparations.map((prep, idx) => (
                <li key={idx} className="font-bold text-lg">{prep}</li>
              ))}
            </ul>
          </div>
        )}
        
        {/* Footer */}
        <div className="text-center font-bold text-sm text-gray-500 mt-10 pt-4 border-t-4 border-black border-dotted">
          <p>Generated automatically by AEGIS Multi-Agent Triage Pipeline</p>
          <p>For official hospital use only. Verify all details on arrival.</p>
        </div>

      </div>
    </div>
  );
}
