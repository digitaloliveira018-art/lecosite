"use client";

import { Suspense } from 'react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { BookingQuiz } from '@/components/quiz/BookingQuiz';
import { Loader2 } from 'lucide-react';

export default function Agendar() {
  return (
    <div className="flex min-h-screen flex-col bg-primary">
      <Navbar />
      <main className="flex-1 container mx-auto px-4 py-8 md:py-12">
        <div className="mx-auto max-w-2xl">
          <Suspense fallback={
            <div className="flex flex-col items-center justify-center p-12 bg-white rounded-3xl shadow-xl min-h-[400px]">
              <Loader2 className="h-12 w-12 text-secondary animate-spin mb-4" />
              <p className="text-secondary font-bold">Carregando formulário...</p>
            </div>
          }>
            <BookingQuiz />
          </Suspense>
        </div>
      </main>
      <Footer />
    </div>
  );
}
