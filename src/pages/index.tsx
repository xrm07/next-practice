import { useState } from 'react';

import { Button } from '@/components/ui/button';

export const Home = () => {
  const [title, setTitle] = useState('Hello, Tailwind CSS!');
  const handleClick = () => {
    setTitle('Hello, Next.js!');
  };

  return (
    <div className='flex min-h-screen items-center justify-center bg-gray-100'>
      <div className='text-center'>
        <h1 className='font-bold text-4xl'>{title}</h1>
        <Button className='mt-4' onClick={() => handleClick()}>
          文字を変える
        </Button>
      </div>
    </div>
  );
};

export default Home;
