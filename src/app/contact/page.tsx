import React from 'react';

export default function ContactPage() {
    return (
        <main className="max-w-xl mx-auto p-8">
            <h1 className="text-3xl font-bold mb-6">Contact Us</h1>
            <form className="space-y-4">
                <div>
                    <label htmlFor="name" className="block font-medium mb-1">Name</label>
                    <input
                        id="name"
                        type="text"
                        className="w-full border rounded px-3 py-2"
                        placeholder="Your Name"
                    />
                </div>
                <div>
                    <label htmlFor="email" className="block font-medium mb-1">Email</label>
                    <input
                        id="email"
                        type="email"
                        className="w-full border rounded px-3 py-2"
                        placeholder="you@example.com"
                    />
                </div>
                <div>
                    <label htmlFor="message" className="block font-medium mb-1">Message</label>
                    <textarea
                        id="message"
                        className="w-full border rounded px-3 py-2"
                        rows={5}
                        placeholder="Type your message here..."
                    />
                </div>
                <button
                    type="submit"
                    className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                >
                    Send Message
                </button>
            </form>
        </main>
    );
}