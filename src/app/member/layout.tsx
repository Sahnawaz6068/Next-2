import React, { ReactNode } from 'react';
import Comment from '@/components/Comment';
import Member from '@/components/Member';

const layout = ({children}:{children:ReactNode}) => {
  return (
    <div>
        <h1>{children}</h1>
        <div className='flex'>
            <Member/>
            <Comment/>
        </div>
    </div>
  )
}

export default layout