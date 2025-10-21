'use client'

import { Home, Lock, X } from 'lucide-react'
import Image from 'next/image'
import React, { useState } from 'react'

const SideBar = () => {
    const [showProjects, setShowProjects] = useState(true)
    const [showPriority, setShowPriority] = useState(false)

    return (
        <div className='fixed flex flex-col min-w-[180px] h-[100%]  shadow-xl 
                        transition-all duration-300 z-40  overflow-y-auto bg-white w-64'>

            {/*Top Section*/}
            <div className='flex m-4 justify-between items-center'>
                <h2 className='text-2xl font-bold'>ABC</h2>
                <X className='size-7'/>
            </div>


            <div className='flex items-center gap-5 border-y-[1.5px] border-gray-200 px-8 py-4 dark:border-gray-200'>
                <Image src="/logo.png" alt="Logo" width={40} height={40} />
                <div className='flex flex-col gap-1.5'>
                    <h3 className='font-semibold'>Dion's Team</h3>
                    <div className='flex gap-2 items-center'>
                        <Lock className='size-4'/>
                        <p className='text-xs'>private</p>
                    </div>
                </div>
            </div>

            <div className='flex flex-col gap-2 px-8 py-4'>
                <div className='flex gap-3 items-center'>
                    <Home className='size-6'/>
                    <p className='font-bold text-md'>Home</p>
                </div>

            </div>

        </div>
    )
}

export default SideBar