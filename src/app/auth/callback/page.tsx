'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase-client'
import { motion } from 'framer-motion'

export default function AuthCallback() {
  const router = useRouter()
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const handleAuthCallback = async () => {
      try {
        const supabase = createClient()
        
        // First, exchange the code for a session if present
        const code = new URLSearchParams(window.location.search).get('code')
        
        if (code) {
          // Exchange the auth code for a session
          const { data, error } = await supabase.auth.exchangeCodeForSession(code)
          
          if (error) {
            console.error('Error exchanging code for session:', error)
            router.push(`/auth/error?error=${encodeURIComponent(error.message)}`)
            return
          }

          if (data.session) {
            // Successfully authenticated, redirect to dashboard
            console.log('Authentication successful')
            router.push('/dashboard')
            return
          }
        }
        
        // If no code, check for existing session
        const { data: sessionData, error: sessionError } = await supabase.auth.getSession()
        
        if (sessionError) {
          console.error('Error getting session:', sessionError)
          router.push(`/auth/error?error=${encodeURIComponent(sessionError.message)}`)
          return
        }
        
        if (sessionData.session) {
          router.push('/dashboard')
        } else {
          // No session found, redirect to sign in
          router.push('/auth/signin')
        }
      } catch (error) {
        console.error('Unexpected error during auth callback:', error)
        const errorMessage = error instanceof Error ? error.message : 'Unknown error'
        router.push(`/auth/error?error=${encodeURIComponent(errorMessage)}`)
      } finally {
        setLoading(false)
      }
    }

    handleAuthCallback()
  }, [router])

  return (
    <div className="min-h-screen relative overflow-hidden bg-black">
      {/* Animated Mesh Gradient Background */}
      <div className="absolute inset-0">
        {/* Multiple animated gradient orbs */}
        <motion.div
          className="absolute w-96 h-96 rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(139,92,246,0.4) 0%, transparent 70%)',
            top: '10%',
            left: '10%',
          }}
          animate={{
            x: [0, 100, 0],
            y: [0, -50, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute w-96 h-96 rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(236,72,153,0.4) 0%, transparent 70%)',
            bottom: '10%',
            right: '10%',
          }}
          animate={{
            x: [0, -80, 0],
            y: [0, 60, 0],
            scale: [1, 1.3, 1],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute w-96 h-96 rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(59,130,246,0.3) 0%, transparent 70%)',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
          }}
          animate={{
            scale: [1, 1.5, 1],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "linear"
          }}
        />
      </div>

      {/* Geometric Pattern Overlay */}
      <div className="absolute inset-0 opacity-10">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute"
            style={{
              width: Math.random() * 200 + 50,
              height: Math.random() * 200 + 50,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              border: '2px solid white',
              borderRadius: Math.random() > 0.5 ? '50%' : '0%',
            }}
            animate={{
              rotate: [0, 360],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: Math.random() * 20 + 10,
              repeat: Infinity,
              ease: "linear"
            }}
          />
        ))}
      </div>

      {/* Main Content - Hexagonal Design */}
      <div className="relative z-10 min-h-screen flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, rotateY: -180 }}
          animate={{ opacity: 1, rotateY: 0 }}
          transition={{ duration: 1, type: "spring" }}
          className="relative"
          style={{ perspective: '1000px' }}
        >
          {/* Hexagonal Container */}
          <div className="relative w-80 h-80 flex items-center justify-center">
            {/* Rotating Hexagons */}
            {[0, 1, 2].map((index) => (
              <motion.div
                key={index}
                className="absolute"
                style={{
                  width: 280 - index * 40,
                  height: 280 - index * 40,
                  clipPath: 'polygon(30% 0%, 70% 0%, 100% 50%, 70% 100%, 30% 100%, 0% 50%)',
                  background: `linear-gradient(135deg, rgba(139,92,246,${0.3 - index * 0.1}), rgba(236,72,153,${0.3 - index * 0.1}))`,
                  border: '2px solid rgba(255,255,255,0.2)',
                }}
                animate={{
                  rotate: [0, index % 2 === 0 ? 360 : -360],
                  scale: [1, 1.05, 1],
                }}
                transition={{
                  duration: 10 + index * 2,
                  repeat: Infinity,
                  ease: "linear"
                }}
              />
            ))}

            {/* Center Circle with 3D effect */}
            <motion.div
              className="relative w-48 h-48 rounded-full flex items-center justify-center"
              style={{
                background: 'linear-gradient(135deg, rgba(139,92,246,0.8), rgba(236,72,153,0.8))',
                boxShadow: '0 20px 60px rgba(139,92,246,0.5), inset 0 0 60px rgba(255,255,255,0.1)',
              }}
              animate={{
                boxShadow: [
                  '0 20px 60px rgba(139,92,246,0.5), inset 0 0 60px rgba(255,255,255,0.1)',
                  '0 20px 80px rgba(236,72,153,0.7), inset 0 0 80px rgba(255,255,255,0.2)',
                  '0 20px 60px rgba(139,92,246,0.5), inset 0 0 60px rgba(255,255,255,0.1)',
                ],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              {/* Orbiting Particles */}
              {[...Array(8)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-3 h-3 rounded-full bg-white"
                  style={{
                    top: '50%',
                    left: '50%',
                  }}
                  animate={{
                    x: Math.cos((i * Math.PI * 2) / 8) * 80,
                    y: Math.sin((i * Math.PI * 2) / 8) * 80,
                    scale: [1, 1.5, 1],
                    opacity: [0.3, 1, 0.3],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    delay: i * 0.15,
                  }}
                />
              ))}

              {/* Central Content */}
              <div className="text-center z-10">
                <motion.div
                  animate={{
                    rotate: 360,
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "linear"
                  }}
                >
                  <div className="w-16 h-16 border-4 border-white border-t-transparent rounded-full mx-auto mb-4"></div>
                </motion.div>
              </div>
            </motion.div>
          </div>

          {/* Text Below */}
          <motion.div
            className="text-center mt-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <h1 className="text-4xl font-bold text-white mb-2 tracking-wider">
              <motion.span
                animate={{
                  textShadow: [
                    '0 0 20px rgba(139,92,246,0.5)',
                    '0 0 40px rgba(236,72,153,0.8)',
                    '0 0 20px rgba(139,92,246,0.5)',
                  ],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                }}
              >
                AUTHENTICATING
              </motion.span>
            </h1>
            <motion.p
              className="text-white/60 text-lg tracking-widest"
              animate={{
                opacity: [0.4, 1, 0.4],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
              }}
            >
              Preparing your experience...
            </motion.p>
          </motion.div>

          {/* Decorative Corner Elements */}
          {[...Array(4)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-24 h-24"
              style={{
                top: i < 2 ? '-50px' : 'auto',
                bottom: i >= 2 ? '-50px' : 'auto',
                left: i % 2 === 0 ? '-50px' : 'auto',
                right: i % 2 === 1 ? '-50px' : 'auto',
                border: '2px solid rgba(255,255,255,0.1)',
                borderRadius: '20%',
              }}
              animate={{
                rotate: [0, i % 2 === 0 ? 90 : -90],
                scale: [1, 1.2, 1],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                delay: i * 0.5,
              }}
            />
          ))}
        </motion.div>
      </div>
    </div>
  )
}