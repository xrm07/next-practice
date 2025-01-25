import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function Home() {
  return (
    <div className='flex min-h-screen items-center justify-center bg-gray-100'>
      <div className='text-center'>
        <h1 className='font-bold text-4xl'>Hello, Tailwind CSS!</h1>
        <Button asChild className='mt-4'>
          <Link href='https://algo-method.co.jp'>アルゴ式</Link>
        </Button>
      </div>
    </div>
  );
}
