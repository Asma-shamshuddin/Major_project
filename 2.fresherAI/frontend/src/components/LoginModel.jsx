import React from 'react'
import { FiX } from "react-icons/fi";
import { motion } from "motion/react"
import { FcGoogle } from "react-icons/fc";
import { signInWithPopup } from 'firebase/auth';
import { auth, provider } from '../utils/firebase';
import api from '../utils/axios';

function LoginModel({ onClose, setUser }) {

    const handleGoogleAuth = async () => {
        try {
            const result = await signInWithPopup(auth, provider)
            const token = await result.user.getIdToken()

            const response = await api.post("/api/auth/login", { token })

            setUser(response?.data?.user)
            onClose()
        } catch (error) {
            //console.log(error)

            //me edit
            console.log("Error status:", error.response?.status);
    console.log("Error message:", error.response?.data);
    console.log("Firebase error:", error.code);

        }
    }

    return (
        <div className='fixed inset-0 z-50 flex items-center justify-center bg-purple-950/30 backdrop-blur-md px-4'>
            <div className='relative w-full max-w-sm
        bg-purple-50/95 backdrop-blur-2xl
        border border-purple-200
        rounded-2xl
        overflow-hidden
        shadow-[0_8px_32px_rgba(139,92,246,0.18)]'>

                <div className='absolute inset-0 bg-gradient-to-br from-purple-200/50 via-transparent to-transparent pointer-events-none' />

                <div className='relative p-7'>
                    <button
                        onClick={onClose}
                        className='absolute top-4 right-4
              text-purple-400 hover:text-purple-900
              transition-colors'><FiX size={16} /></button>

                    <h2 className='text-lg font-bold text-center mb-2 text-purple-950'>
                        Sign In to {" "}
                        <span className='font-extrabold text-lg tracking-tight text-purple-700'>AI Interview Platfrom</span>
                    </h2>
                    <p className='text-purple-600/80 text-center text-xs'>
                        Continue your AI interview journey
                    </p>

                    <div className='mt-7'>
                        <motion.button
                            onClick={handleGoogleAuth}
                            whileHover={{ scale: 1.04 }}
                            whileTap={{ scale: 0.97 }}
                            className='w-full flex items-center justify-center gap-3 py-3 rounded-xl border border-purple-200 bg-white/80 backdrop-blur-md hover:border-purple-400 hover:bg-purple-100 shadow-inner transition-all'
                        >
                            <FcGoogle size={18} />
                            <span className='text-purple-900 font-medium text-sm'>
                                Continue with Google
                            </span>
                        </motion.button>
                    </div>
                </div>

                <div className='relative border-t border-purple-200 bg-purple-100/70 p-4 text-center'>
                    <p className='text-purple-500 text-xs'>
                        Secure authentication powered by Firebase
                    </p>
                </div>
            </div>
        </div>
    )
}

export default LoginModel
