import { CD } from '@/types/cd';
import React from 'react';
import CDModel from './CDModel';

export default function CDDetails({
  data,
  onClose,
}: {
  data: CD;
  onClose: () => void;
}) {
  return (
    <div className="absolute top-0 left-0 bg-black/50 w-screen h-screen">
      <p onClick={onClose} className='text-white'>Close</p>
      <CDModel data={data}/>
    </div>
  );
}
