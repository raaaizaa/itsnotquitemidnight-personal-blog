'use client';

import { CD } from '@/types/cd';
import Image from 'next/image';
import React, { useState } from 'react';
import CDDetails from '../cd-detail/CDDetail';

export default function CDSpine({ item }: { item: CD }) {
  const [open, setOpen] = useState(false);
  const spine = item.assets.find((asset) => asset.type === 'SPINE');

  if (!spine) return null;

  return (
    <>
      <a onClick={() => setOpen(true)}>
        <Image
          src={spine.url}
          alt={`${item.title} spine`}
          width={100}
          height={100}
          sizes="(max-width: 768px) 20px, 40px"
          className="object-fill hover:scale-105 cursor-pointer"
        />
      </a>

      {open && <CDDetails data={item} onClose={() => setOpen(false)} />}
    </>
  );
}
