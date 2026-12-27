import '@/app/globals.css';
import { Inconsolata } from 'next/font/google';
import type { Metadata } from 'next';
// import type { User as AuthUser } from '@supabase/supabase-js';
// import getAuthUser from '@/lib/auth/getAuthUser';
import ModalProviderWrapper from '@/components/Templates/ModalProviderWrapper'
import ThemeProviderWrapper from '@/components/Templates/ThemeProviderWrapper';
import Header from '@/components/Organisms/Header';
import Main from '@/components/Templates/Main';
import Footer from '@/components/Organisms/Footer';

const fnt = Inconsolata({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Green Mart',
  description: 'EC website for larning new things',
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // const user: AuthUser | null = await getAuthUser();

  return (
    <html lang='en' className='select-none'>
      <body className={fnt.className}>
        <ModalProviderWrapper>
          <ThemeProviderWrapper>
            <Header user={null} />
            <Main>{children}</Main>
            <Footer />
          </ThemeProviderWrapper>
        </ModalProviderWrapper>
      </body>
    </html>
  );
}
