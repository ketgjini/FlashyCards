'use client';

import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';

export default function AddForm() {
    const router = useRouter();
    const searchParams = useSearchParams();

    const initialLevel = searchParams.get('level') || '';

    const [form, setForm] = useState({
        word: '',
        meaning: '',
        description: '',
        level: initialLevel,
    });

    const isValid =
        form.word.trim() &&
        form.meaning.trim() &&
        form.description.trim() &&
        form.level.trim();

    useEffect(() => {
        setForm(prev => ({
            ...prev,
            level: initialLevel,
        }));
    }, [initialLevel]);

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();

        const res = await fetch('/api/flashcards', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(form),
        });

        const newCard = await res.json();

        setForm({ word: '', meaning: '', description: '', level: '' });

        router.push(`/?focus=${newCard._id}`);
    }

    return (
        <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-orange-50 to-slate-100 p-6">

            <form className="w-96 bg-white shadow-xl rounded-2xl p-6 border border-slate-200 flex flex-col gap-4">

                {/* HEADER */}
                <div className="text-center mb-2">
                    <h1 className="text-2xl font-bold text-orange-600">
                        Add Flashcard
                    </h1>
                    <p className="text-sm text-slate-500">
                        Build your vocabulary step by step
                    </p>
                </div>

                {/* WORD */}
                <input
                    className="w-full border border-slate-300 bg-white text-slate-900 placeholder:text-slate-400 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-400"
                    placeholder="Word"
                    value={form.word}
                    onChange={(e) => setForm({ ...form, word: e.target.value })}
                />

                {/* MEANING */}
                <input
                    className="w-full border border-slate-300 bg-white text-slate-900 placeholder:text-slate-400 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-400"
                    placeholder="Meaning"
                    value={form.meaning}
                    onChange={(e) =>
                        setForm({ ...form, meaning: e.target.value })
                    }
                />

                {/* DESCRIPTION */}
                <textarea
                    className="w-full border border-slate-300 bg-white text-slate-900 placeholder:text-slate-400 p-3 rounded-xl min-h-[120px] resize-y focus:outline-none focus:ring-2 focus:ring-orange-400"
                    placeholder="Description"
                    value={form.description}
                    onChange={(e) =>
                        setForm({ ...form, description: e.target.value })
                    }
                />

                {/* LEVEL */}
                <select
                    className="w-full border border-slate-300 bg-white text-slate-900 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-400"
                    value={form.level}
                    onChange={(e) =>
                        setForm({ ...form, level: e.target.value })
                    }
                >
                    <option value="">Select level</option>
                    <option value="A1">A1 (Beginner)</option>
                    <option value="A2">A2 (Elementary)</option>
                    <option value="B1">B1 (Intermediate)</option>
                    <option value="B2">B2 (Upper Intermediate)</option>
                    <option value="C1">C1 (Advanced)</option>
                    <option value="C2">C2 (Proficient)</option>
                </select>

                {/* BUTTONS */}
                <div className="flex gap-2 mt-2">

                    <button
                        type="button"
                        onClick={() => router.push('/')}
                        className="flex-1 bg-slate-100 text-slate-700 py-3 rounded-xl font-medium hover:bg-slate-200 transition"
                    >
                        Cancel
                    </button>

                    <button
                        onClick={handleSubmit}
                        disabled={!isValid}
                        className="flex-1 bg-orange-600 text-white py-3 rounded-xl font-semibold disabled:opacity-50"
                    >
                        Save
                    </button>

                </div>

            </form>
        </main>
    );
}