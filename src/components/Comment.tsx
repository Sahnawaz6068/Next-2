import { resolve } from 'path'
import React from 'react'

const Comment = async () => {
    await new Promise(resolve=>setTimeout(()=>{
    resolve("Content is loading...")
},4000))
  return (
    <div className='border p-[10rem] w-[30rem]'>Comment</div>
  )
}

export default Comment