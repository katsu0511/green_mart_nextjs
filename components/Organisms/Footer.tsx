// import type { User as AuthUser } from '@supabase/supabase-js';

export default async function Footer() {
  return (
    <footer className='fixed bg-[color:var(--primary)] w-full h-10 z-10 bottom-0'>
      <div className='text-white text-xl max-w-screen-xl w-full h-full leading-10 text-center mx-auto my-0 px-4 py-0'>&copy; Green Mart</div>
    </footer>
  );
}
