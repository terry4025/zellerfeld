'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'

export function InitialLoader() {
    const [isLoading, setIsLoading] = useState(true)

    useEffect(() => {
        // Hide scrollbar while loading
        if (typeof window !== 'undefined') {
            document.body.style.overflow = 'hidden'

            const timer = setTimeout(() => {
                setIsLoading(false)
                document.body.style.overflow = ''
            }, 3400) // 3.4 seconds total loader duration

            return () => {
                clearTimeout(timer)
                document.body.style.overflow = ''
            }
        }
    }, [])

    return (
        <AnimatePresence>
            {isLoading && (
                <motion.div
                    key="loader"
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0, y: "-100%" }}
                    transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
                    className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#111111] text-white overflow-hidden origin-top"
                >
                    {/* Background grid texture to simulate a 3D printing bed */}
                    <div className="absolute inset-x-0 bottom-[-50%] h-[150%] opacity-15 bg-[linear-gradient(rgba(255,255,255,0.2)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.2)_1px,transparent_1px)] bg-[size:60px_60px] [transform:perspective(1000px)_rotateX(75deg)_scale(2)] origin-bottom pointer-events-none" />

                    {/* Core Logo & Layout */}
                    <div className="relative flex flex-col items-center justify-center z-10 w-full max-w-sm mt-[-10vh]">

                        {/* The Z Logo wrapper */}
                        <motion.div
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ duration: 0.8, ease: "easeOut" }}
                            className="relative text-[12rem] md:text-[16rem] font-bold tracking-tighter select-none leading-none flex items-center justify-center mb-8"
                        >
                            {/* Background "Ghost" Z */}
                            <span className="text-white/10 relative">Z</span>

                            {/* Foreground "Printed" Z */}
                            <motion.div
                                initial={{ clipPath: "polygon(0 100%, 100% 100%, 100% 100%, 0 100%)" }}
                                animate={{ clipPath: "polygon(0 0%, 100% 0%, 100% 100%, 0 100%)" }}
                                transition={{ duration: 2.0, delay: 0.5, ease: [0.25, 1, 0.5, 1] }}
                                className="absolute inset-0 text-white flex items-center justify-center"
                            >
                                Z
                            </motion.div>

                            {/* Laser / Scanner line doing the "printing" */}
                            <motion.div
                                initial={{ bottom: "0%", opacity: 0, height: "3px" }}
                                animate={{
                                    bottom: ["0%", "100%", "100%"],
                                    opacity: [0, 1, 1, 0],
                                }}
                                transition={{ duration: 2.0, delay: 0.5, ease: [0.25, 1, 0.5, 1] }}
                                className="absolute left-[-5%] right-[-5%] bg-white shadow-[0_0_25px_8px_rgba(255,255,255,0.7)] z-10 rounded-full"
                            />
                        </motion.div>

                        {/* Brand Name */}
                        <motion.div
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 1.8 }}
                            className="flex flex-col items-center"
                        >
                            <div className="text-2xl md:text-3xl font-bold tracking-[0.3em] uppercase ml-[0.3em]">
                                Zellerfeld
                            </div>
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ duration: 0.6, delay: 2.4 }}
                                className="text-xs text-white/50 mt-4 tracking-[0.3em] uppercase font-mono text-center"
                            >
                                Printed shoes on every foot
                            </motion.div>
                        </motion.div>

                        {/* Bottom Progress Bar */}
                        <motion.div
                            className="absolute -bottom-32 w-48 max-w-[80vw] h-[2px] bg-white/10 rounded-full overflow-hidden"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.5, delay: 0.5 }}
                        >
                            <motion.div
                                className="w-full h-full bg-white origin-left"
                                initial={{ scaleX: 0 }}
                                animate={{ scaleX: 1 }}
                                transition={{ duration: 2.4, delay: 0.5, ease: [0.76, 0, 0.24, 1] }}
                            />
                        </motion.div>

                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    )
}
