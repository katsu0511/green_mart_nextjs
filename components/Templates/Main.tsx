'use client';

import useModal from '@/lib/hooks/useModal';
import ErrorModal from '@/components/Organisms/ErrorModal';

export default function Main({ children }: { children: React.ReactNode }) {
  const { displayErrorModal } = useModal();

  return (
    <main className='flex min-h-dvh w-full py-20'>
      <div className='mx-auto w-full max-w-7xl flex-1 px-4'>{children}</div>
      { displayErrorModal && <ErrorModal /> }
    </main>
  );
}
