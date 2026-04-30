import Image from 'next/image';
import React from 'react';
import logo from '../../public/ChatGPT Image Apr 29, 2026, 10_08_49 PM.png'
import { Button } from '@heroui/react';
import Link from 'next/link';
const Nav = () => {
    return (
        <div className='shadow'>
            <div className='flex justify-between mx-auto items-center container'>
            <div>
               <Link href = '/'> <Image src={logo} height={80} width={80} alt='logImage'></Image></Link>
            </div>
            <div>
                <ul className='flex gap-4'>
                    <Link href= '/'><li>Home</li></Link>
                    <Link href= '/allbooks'><li>All Books</li></Link>
                    <Link href= '/myprofile'><li>My Profile</li></Link>
                </ul>
            </div>
            <div>
               <Button size='lg'>Login</Button>
            </div>
        </div>
        </div>
    );
};

export default Nav;