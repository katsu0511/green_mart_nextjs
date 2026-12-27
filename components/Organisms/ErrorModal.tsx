import useModal from '@/lib/hooks/useModal';
import { useRouter } from 'next/navigation';
import { Button } from '@mui/material';

export default function ErrorModal() {
  const { errorMessage, setErrorMessage, setDisplayErrorModal } = useModal();
  const router = useRouter();

  const onBackToHome = () => {
    setDisplayErrorModal(false);
    setErrorMessage('');
    router.push('/');
  };

  return (
    <div className='fixed flex justify-center items-center bg-[rgba(0,0,0,0.8)] w-full h-full z-[100] left-0 top-0'>
      <div className='flex justify-center items-center bg-[color:var(--bg)] w-70 h-40 rounded-lg'>
        <div className='text-center'>
          <p className='w-full mb-5'>{errorMessage}</p>
          <Button
            variant='contained'
            color='error'
            onClick={onBackToHome}
            sx={{ color: 'white' }}
          >
            Back to home
          </Button>
        </div>
      </div>
    </div>
  );
}
