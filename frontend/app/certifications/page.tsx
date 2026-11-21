"use client";

import React, { useEffect, useState } from "react";
import { portfolioService } from "../../services/portfolioService";
import { Certification } from "../../types";
import { Award, ExternalLink, Calendar, CheckCircle2 } from "lucide-react";

export default function CertificationsPage() {
  const [certifications, setCertifications] = useState<Certification[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    portfolioService
      .getCertifications()
      .then(setCertifications)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="pt-32 pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mb-12">
        <div className="inline-flex items-center space-x-2 font-mono text-xs text-[#ccff00] tracking-wider uppercase mb-2">
          <Award className="w-3.5 h-3.5" />
          <span>Verified Credentials</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#f4f4f5]">
          Certifications & Accreditations
        </h1>
        <p className="text-xs sm:text-sm text-[#a1a1aa] mt-3 leading-relaxed">
          Industry-standard certifications validating full-stack software development competency and machine learning engineering specializations.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {certifications.map((cert) => (
          <div
            key={cert.id || cert.name}
            className="p-8 rounded-3xl bg-[#111317] border border-[#20232a] hover:border-[#ccff00]/40 transition-all flex flex-col justify-between shadow-card group"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 rounded-xl bg-[#16181f] border border-[#252830] flex items-center justify-center text-[#ccff00]">
                  <Award className="w-5 h-5" />
                </div>
                <div className="flex items-center space-x-1.5 text-xs font-mono text-[#71717a]">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>{cert.issueDate}</span>
                </div>
              </div>

              <h2 className="text-lg font-bold text-white group-hover:text-[#ccff00] transition-colors mb-1.5">
                {cert.name}
              </h2>
              <p className="text-xs font-mono text-[#a1a1aa] mb-4">
                Issued by: <span className="text-white font-medium">{cert.issuer}</span>
              </p>
            </div>

            <div className="pt-4 border-t border-[#1e2129] flex items-center justify-between">
              <span className="inline-flex items-center space-x-1 text-[11px] font-mono text-[#ccff00]">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Verified Certificate</span>
              </span>

              {cert.credentialUrl && (
                <a
                  href={cert.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-1 text-xs font-mono text-[#a1a1aa] hover:text-white transition-colors"
                >
                  <span>Verify</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
