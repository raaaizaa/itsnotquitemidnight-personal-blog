import React from 'react';
import CDSpine from '../cd-spine/CDSpine';
import { CD } from '@/types/cd';

interface Props {
  data: CD[];
}

export default function CDRack({ data }: Props) {
  return (
    <div>
      {data.map((item) => (
        <CDSpine item={item} key={`${item.id}-${item.title}`} />
      ))}
    </div>
  );
}
