import CDRack from '@/components/whatsonmyrack/cd-rack/CDRack';
import { getCdList } from '@/services/getCdList';
import React from 'react';

export default async function WhatsOnMyRack() {
  const data = await getCdList();

  return (
    <div>
      <p className="text-black text-[72px]">What&apos;s on my rack?</p>
      <CDRack data={data}/>
    </div>
  );
}
