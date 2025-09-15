import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { bus12Members } from "../../store/bus12List";

type Params = {
  params: { id: string };
};

export function generateStaticParams() {
  // Pre-render member pages for ids 1..12
  return bus12Members.map((_, idx) => ({ id: String(idx + 1) }));
}

export default function MemberDetailPage({ params }: Params) {
  const index = Number(params.id);
  if (!Number.isInteger(index) || index < 1 || index > bus12Members.length) {
    notFound();
  }

  const member = bus12Members[index - 1];

  return (
    <main className="max-w-2xl mx-auto py-12 px-6">
      <Link href="/member" className="inline-block text-blue-700 hover:underline mb-8 transition-colors">
        ← Back to members
      </Link>
      <div className="mt-6 bg-gradient-to-br from-white via-gray-50 to-gray-100 rounded-xl shadow-lg p-8">
        <div className="flex items-center gap-6">
          <div className="w-20 h-20 rounded-full bg-blue-100 flex items-center justify-center text-blue-500 text-3xl font-semibold shadow">
            {index}
          </div>
          <div>
            <h1 className="text-3xl font-extrabold text-gray-900">{member.nameThai}</h1>
            <p className="text-lg text-gray-700 mt-1">{member.fullName}</p>
          </div>
        </div>
      </div>
    </main>
  );
}

