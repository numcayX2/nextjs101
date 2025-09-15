import React from "react";
import Link from "next/link";
import { bus12Members } from "../store/bus12List";

export default function MemberPage() {
    return (
        <main className="max-w-2xl mx-auto py-10 px-4">
            <ul className="divide-y divide-gray-200 bg-white rounded-lg shadow">
            {bus12Members.map((member, index) => (
                <li key={index} className="py-3 px-4 flex items-center hover:bg-gray-50 transition">
                <Link
                    href={`/member/${index + 1}`}
                    className="flex-1 text-gray-900 font-medium no-underline"
                >
                    <span className="mr-2 text-gray-400">{index + 1}.</span>
                    <span className="mr-2">{member.nameThai}</span>
                    <span className="text-gray-500 text-sm">{member.fullName}</span>
                </Link>
                </li>
            ))}
            </ul>
        </main>
    );
}
