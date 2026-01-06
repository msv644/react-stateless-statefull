import React, { useState } from "react";
import { CiHeart } from "react-icons/ci";
import { GoComment } from "react-icons/go";
import { IoIosSend } from "react-icons/io";
import { CiBookmark } from "react-icons/ci";
import { IoIosMore } from "react-icons/io";
import { FaHeart } from "react-icons/fa";
import  LikeButton  from '../components/LikeButton'


const imgUser = "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"

const imgPost = "https://i.pinimg.com/736x/a6/ee/00/a6ee00957c501c88db30443844f6341b.jpg"



const InstagramCard = () => {
    const  [like, setLike] = useState(false)
    return (
        <div className="flex flex-col  bg-white rounded-2xl border border-slate-300">
            <div className="flex flex-row justify-between items-center p-2 mt-2 mx-4">
                { /* Heading */}
                <div className="flex flex-row items-center gap-4">
                    <img src={imgUser} className="w-12 h-12 rounded-full object-cover" />
                    <span>Username</span>
                </div>
                <IoIosMore className="w-6 h-6"/>
            </div>
            <div>
                <img src={imgPost}  />
            </div>
            {/* icons */}
            <div className="my-2 mx-4 flex flex-row justify-between">
                <div className="flex flex-row items-center gap-4">
                    <LikeButton onClick={() => setLike(prev => !prev)}>{like ? ( <FaHeart className="w-7 h-7 text-black" />) : ( <CiHeart className="w-8 h-8" />)}</LikeButton>
                    <GoComment className="w-7 h-7" />
                    <IoIosSend className="w-8 h-8" />
                </div>
                <CiBookmark className="w-7 h-7"/>
            </div>
            <div className="mb-4 mx-4">
                <div className="flex gap-4 items-center mb-2">
                    <img src={imgUser}  className="w-6 h-6 rounded-full shrink-0"/>

                    <p className="text-sm">
                        Liked by <strong>Username</strong> and <strong>other 2456</strong>
                    </p>
                </div>

                <p className="text-sm text-left w-full">
                    <strong>Username</strong> Lorem ipsum dolor sit, amet consectetur adipisicing elit. Culpa officiis tempora pariatur dolore ullam asperiores.
                </p>

                <span className="block text-slate-500 text-sm mt-1 text-left w-full">
                    Show all the 164 comments
                </span>

                 <p className="mt-2 text-slate-600 text-xs uppercase text-left w-full">12 Hours Ago</p>
            </div>
           
        </div>
    )
}

export default InstagramCard