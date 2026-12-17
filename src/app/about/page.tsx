"use client";

import React from "react";
import {
  Trees,
  Shield,
  CheckCircle2,
  AlertTriangle,
  Scale,
  Heart,
  FileText,
  Mail,
  HelpCircle,
  Phone,
  MessageCircle,
} from "lucide-react";

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <span className="text-xs font-bold uppercase tracking-wider text-emerald-800 bg-emerald-100 px-3 py-1 rounded-full">
          Civic Charter & Transparency
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#1b4332] tracking-tight">
          About Save Dhurwa Trees
        </h1>
        <p className="text-sm text-gray-600 leading-relaxed">
          &quot;Development Without Destruction.&quot; A digital platform dedicated to
          preserving Ranchi&apos;s mature urban green canopy through evidence, engineering,
          and democratic dialogue.
        </p>
      </div>

      {/* Core Principles */}
      <div className="bg-white rounded-3xl border border-gray-200 p-6 sm:p-10 shadow-sm space-y-6">
        <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2 border-b pb-3">
          <Scale className="w-5 h-5 text-emerald-700" />
          <span>Our Founding Principles</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs text-gray-700 leading-relaxed">
          <div className="p-4 bg-gray-50 rounded-2xl border border-gray-200 space-y-2">
            <h3 className="font-bold text-gray-900 text-sm flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>1. Evidence-Based & Factual</span>
            </h3>
            <p>
              We distinguish strictly between official verified survey records, media
              reports, and unverified estimates. We never invent tree coordinates,
              permissions, or impact figures.
            </p>
          </div>

          <div className="p-4 bg-gray-50 rounded-2xl border border-gray-200 space-y-2">
            <h3 className="font-bold text-gray-900 text-sm flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>2. Constructive & Pro-Mobility</span>
            </h3>
            <p>
              We support better roads, safer commutes, and infrastructure progress in
              Ranchi. Our goal is to achieve modern mobility through smarter geometric
              design rather than indiscriminate deforestation.
            </p>
          </div>

          <div className="p-4 bg-gray-50 rounded-2xl border border-gray-200 space-y-2">
            <h3 className="font-bold text-gray-900 text-sm flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>3. Lawful & Nonpartisan</span>
            </h3>
            <p>
              The platform is entirely independent of political affiliations, commercial
              interests, or partisan groups. We advocate lawfully through Right to
              Information, public consultations, and peaceful representations.
            </p>
          </div>

          <div className="p-4 bg-gray-50 rounded-2xl border border-gray-200 space-y-2">
            <h3 className="font-bold text-gray-900 text-sm flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>4. Open Civic Data</span>
            </h3>
            <p>
              All aggregated mapping data, species distributions, and documents are made
              freely available to citizens, researchers, urban planners, and government
              agencies.
            </p>
          </div>
        </div>
      </div>

      {/* Independent Civic Research & Open Data Scope */}
      <div className="bg-white rounded-3xl border border-gray-200 p-6 sm:p-8 space-y-4 shadow-sm text-xs text-gray-700">
        <div className="flex items-center gap-2 text-emerald-800 font-bold text-sm">
          <Heart className="w-5 h-5 text-emerald-700" />
          <span>Independent Citizen Research &amp; Open Data Initiative</span>
        </div>
        <p className="leading-relaxed">
          Ranchi Civic Portal is an independent, self-built civic technology and data
          platform designed to bring verified public information—across urban tree canopy
          audits, environmental telemetry, and live blood bank stock—together for Ranchi
          citizens and government authorities in one transparent hub.
        </p>
      </div>

      {/* Explicit Legal Clarification: Not an Agitation or Protest */}
      <div className="bg-emerald-50 rounded-3xl border-2 border-emerald-300 p-6 sm:p-8 space-y-3 shadow-sm text-xs text-emerald-950">
        <h3 className="text-base font-bold text-[#1b4332] flex items-center gap-2">
          <Shield className="w-5 h-5 text-emerald-700" />
          <span>Non-Protest & Lawful Civic Charter</span>
        </h3>
        <p className="leading-relaxed">
          <strong>This platform is NOT an agitation, demonstration, road blockade, or confrontational protest.</strong> We operate with complete respect for lawful procedures, public order, and the civic necessity of modern infrastructure development in Ranchi.
        </p>
        <p className="leading-relaxed text-gray-700">
          Our initiative functions exclusively as an <strong>open academic research and environmental documentation project</strong>. By recording tree coordinates, avian habitats, and mature canopy health, we aim to provide objective, verified data that assists urban planners, environmental authorities, and policymakers in achieving balanced, sustainable infrastructure without unnecessary ecological loss.
        </p>
      </div>

      {/* Disclaimers & Independent Nature */}
      <div className="bg-[#fcfbf7] rounded-3xl border border-amber-300 p-6 sm:p-8 space-y-4 shadow-sm text-xs text-amber-950">
        <h3 className="text-base font-bold text-amber-900 flex items-center gap-2">
          <Shield className="w-5 h-5 text-amber-700" />
          <span>Statutory Disclaimer & Independence</span>
        </h3>
        <p className="leading-relaxed">
          Ranchi Civic Portal is an independent civic data and research initiative built to serve Ranchi citizens and public institutions. It is <strong>NOT an official government portal</strong> and operates independently of the State Highways Authority of Jharkhand (SHAJ), the Department of Forest, Environment &amp; Climate Change, JSACS, or any municipal body.
        </p>
        <p className="leading-relaxed text-amber-900/90">
          The reported figure of approximately 7,000 potentially affected trees is treated
          as an unverified estimate derived from public representations and media
          coverage until official joint-survey enumeration records are officially
          published.
        </p>
      </div>

      {/* Correction & Fact-Check Request */}
      <div className="bg-white rounded-3xl border border-gray-200 p-6 sm:p-8 space-y-4 shadow-sm text-xs text-gray-700">
        <h3 className="text-base font-bold text-gray-900 flex items-center gap-2">
          <Mail className="w-5 h-5 text-emerald-700" />
          <span>Notice of Corrections & Document Submissions</span>
        </h3>
        <p className="leading-relaxed">
          If you represent a government department, surveying firm, media agency, or
          citizen group and notice any factual discrepancy in a tree record, alignment
          chainage, or document classification, please notify our audit team:
        </p>
        <div className="flex flex-wrap items-center gap-2">
          <a
            href="https://wa.me/919738391009?text=Hello%21%20I%20would%20like%20to%20connect%20regarding%20Ranchi%20Civic%20Portal."
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 bg-emerald-50 hover:bg-emerald-100 rounded-xl border border-emerald-200 font-mono text-emerald-900 font-semibold inline-flex items-center gap-1.5 transition-colors"
          >
            <MessageCircle className="w-4 h-4 text-emerald-700" />
            <span>WhatsApp: +91 97383 91009</span>
          </a>
          <a
            href="tel:+919738391009"
            className="p-3 bg-gray-100 hover:bg-gray-200 rounded-xl border border-gray-300 font-mono text-gray-900 font-semibold inline-flex items-center gap-1.5 transition-colors"
          >
            <Phone className="w-4 h-4 text-gray-700" />
            <span>Call: +91 97383 91009</span>
          </a>
        </div>
        <p className="text-[11px] text-gray-500">
          All corrections are promptly investigated against primary sources and recorded in
          our public audit log.
        </p>
      </div>
    </div>
  );
}
