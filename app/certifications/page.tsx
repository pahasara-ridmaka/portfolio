import React from "react";
import NavBar from "../../components/NavBar";
import ProfileCard from "../../components/ProfileCard";
import CertificationCard from "../../components/CertificationCard";
import { certifications } from "../data/certifications";

export default function CertificationsPage() {
  return (
    <main className="min-h-screen">
   
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4">
            <h2 className="text-xl font-bold">Certifications</h2>
            <p className="text-sm text-slate-400">Certifications, badges and training credentials.</p>
          </div>

          <div className="mt-4">
            <section className="mt-4   border-slate-800 rounded-xl">
              {certifications.map((c) => (
                <CertificationCard key={c.id} cert={c} />
              ))}
            </section>
          </div>
  

    </main>
  );
}
