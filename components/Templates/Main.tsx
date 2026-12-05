'use client';

export default function Main({ children }: { children: React.ReactNode }) {
  return (
    <main className='flex min-h-dvh w-full py-20'>
      <div className='mx-auto w-full max-w-7xl flex-1 px-4'>{children}</div>
    </main>
  );
}
