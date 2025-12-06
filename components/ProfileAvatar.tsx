import React from 'react'
import Image from 'next/image'

const ProfileAvatar = () => {
  return (
    <div className=" rounded-full border-red-500 border-2 flex items-center justify-center text-2xl font-semibold">
            <Image src="/images/profile.png" alt="Profile Picture" width={64} height={64} className="rounded-full" />
          </div>
  )
}

export default ProfileAvatar
