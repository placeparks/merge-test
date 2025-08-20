"use client"

import { useState, memo, useEffect } from "react"

interface FlippableCardPreviewProps {
  artwork: string | null
  isLoading?: boolean
  defaultImage?: string
}

export const FlippableCardPreview = memo(function FlippableCardPreview({ artwork, isLoading = false, defaultImage = "/generate_default_image.webp" }: FlippableCardPreviewProps) {
  const [isFlipped, setIsFlipped] = useState(false)
  const [imageError, setImageError] = useState(false)
  const [isMobile, setIsMobile] = useState(false)

  // Use effect to detect mobile after hydration to avoid SSR mismatch
  useEffect(() => {
    setIsMobile('ontouchstart' in window)
  }, [])

  return (
    <div className="relative w-full max-w-md mx-auto font-mono">
      {/* Card Container with 3D flip effect - Standard playing card ratio 2.5:3.5 */}
      <div
        className="relative w-full cursor-pointer"
        style={{
          perspective: "1000px",
          aspectRatio: "2.5 / 3.5",
          maxWidth: "100%",
        }}
        onMouseEnter={() => setIsFlipped(true)}
        onMouseLeave={() => setIsFlipped(false)}
      >
        <div
          className={`relative w-full h-full transition-transform duration-700 ease-in-out transform-style-preserve-3d ${
            isFlipped ? "rotate-y-180" : ""
          }`}
        >
          {/* Front of Card */}
          <div className="absolute inset-0 w-full h-full backface-hidden">
            <div className="relative w-full h-full rounded-2xl border-2 border-cyber-cyan/50 shadow-2xl cyber-card-glow-gradient overflow-hidden">
              {/* Loading Animation */}
              {isLoading ? (
                <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-cyber-dark to-cyber-darker rounded-xl">
                  <div className="flex flex-col items-center">
                    {/* Cyberpunk Loading Animation */}
                    <div className="relative w-24 h-24 flex items-center justify-center">
                      {/* Outer rotating ring */}
                      <div className="absolute inset-0 border-4 border-cyber-cyan/30 rounded-full animate-spin" 
                           style={{ animationDuration: '3s' }}>
                        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1 w-2 h-2 bg-cyber-cyan rounded-full shadow-[0_0_10px_rgba(0,255,255,0.8)]" />
                      </div>
                      
                      {/* Inner counter-rotating ring */}
                      <div className="absolute inset-2 border-2 border-cyber-pink/30 rounded-full animate-spin" 
                           style={{ animationDuration: '2s', animationDirection: 'reverse' }}>
                        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1 w-1.5 h-1.5 bg-cyber-pink rounded-full shadow-[0_0_8px_rgba(255,0,127,0.8)]" />
                      </div>
                      
                      {/* Center pulse */}
                      <div className="absolute inset-6 bg-cyber-cyan/20 rounded-full animate-pulse" 
                           style={{ animationDuration: '1.5s' }}>
                        <div className="w-full h-full bg-gradient-to-br from-cyber-cyan/40 to-cyber-pink/40 rounded-full" />
                      </div>
                    </div>
                    
                    {/* Loading text */}
                    <div className="mt-6 text-center">
                      <div className="text-cyber-cyan text-sm font-bold tracking-wider animate-pulse loading-text">
                        <span className="text-1">GENERATING</span>
                        <span className="text-2">PROCESSING</span>
                        <span className="text-3">FINALIZING</span>
                        <span className="text-4 whitespace-nowrap">ALMOST READY</span>
                      </div>
                      {/* Cyberpunk loading bar */}
                      <div className="mt-3 w-32 mx-auto">
                        <div className="relative h-1 bg-cyber-dark/50 border border-cyber-cyan/30 overflow-visible">
                          {/* Background grid effect */}
                          <div className="absolute inset-0 opacity-30">
                            <div className="absolute inset-0 bg-[repeating-linear-gradient(90deg,transparent,transparent_2px,rgba(0,255,255,0.1)_2px,rgba(0,255,255,0.1)_4px)]" />
                          </div>
                          
                          {/* Main progress bar */}
                          <div 
                            className="absolute inset-y-0 left-0 bg-gradient-to-r from-cyber-cyan via-cyber-pink to-cyber-cyan loading-bar"
                            style={{
                              boxShadow: '0 0 10px rgba(0,255,255,0.8), inset 0 0 3px rgba(255,255,255,0.5)'
                            }}
                          />
                          
                          {/* Glowing edge */}
                          <div 
                            className="absolute inset-y-0 w-4 bg-gradient-to-r from-transparent to-white/80 loading-bar"
                            style={{
                              filter: 'blur(2px)'
                            }}
                          />
                          
                          {/* Energy overflow particles - appear at 100% */}
                          <div className="energy-particles absolute inset-0">
                            <div className="particle particle-1 absolute w-1 h-1 bg-cyber-cyan rounded-full" />
                            <div className="particle particle-2 absolute w-1 h-1 bg-cyber-pink rounded-full" />
                            <div className="particle particle-3 absolute w-1 h-1 bg-white rounded-full" />
                          </div>
                        </div>
                        
                        {/* Progress indicators */}
                        <div className="flex justify-between mt-1">
                          <span className="text-[8px] text-cyber-cyan/50 font-mono">0%</span>
                          <span className="text-[8px] text-cyber-pink/50 font-mono complete-indicator">100%</span>
                        </div>
                      </div>
                      
                      <style jsx>{`
                        /* Loading text transitions */
                        .loading-text {
                          position: relative;
                          height: 20px;
                          display: flex;
                          justify-content: center;
                          align-items: center;
                        }
                        
                        .loading-text span {
                          position: absolute;
                          opacity: 0;
                        }
                        
                        .text-1 {
                          animation: fadeText1 42s ease-out forwards;
                        }
                        
                        .text-2 {
                          animation: fadeText2 8s ease-out 42s forwards;
                        }
                        
                        .text-3 {
                          animation: fadeText3 8s ease-out 50s forwards;
                        }
                        
                        .text-4 {
                          animation: fadeText4 45s ease-out 58s forwards;
                        }
                        
                        @keyframes fadeText1 {
                          0% { opacity: 1; }
                          95% { opacity: 1; }
                          100% { opacity: 0; }
                        }
                        
                        @keyframes fadeText2 {
                          0% { opacity: 0; }
                          5% { opacity: 1; }
                          95% { opacity: 1; }
                          100% { opacity: 0; }
                        }
                        
                        @keyframes fadeText3 {
                          0% { opacity: 0; }
                          5% { opacity: 1; }
                          95% { opacity: 1; }
                          100% { opacity: 0; }
                        }
                        
                        @keyframes fadeText4 {
                          0% { 
                            opacity: 0;
                            color: #00ffff;
                          }
                          2% { 
                            opacity: 1;
                            color: #00ffff;
                          }
                          20% {
                            opacity: 1;
                            color: #ff007f;
                            text-shadow: 0 0 10px rgba(255,0,127,0.5);
                          }
                          40% {
                            opacity: 1;
                            color: #ff00aa;
                            text-shadow: 0 0 20px rgba(255,0,127,0.8);
                          }
                          70% {
                            opacity: 1;
                            color: #ff66cc;
                            text-shadow: 0 0 25px rgba(255,0,127,0.9);
                          }
                          100% { 
                            opacity: 1;
                            color: #ffffff;
                            text-shadow: 0 0 30px rgba(255,0,127,1), 0 0 40px rgba(255,255,255,0.8);
                            filter: brightness(1.5);
                          }
                        }
                        
                        /* Loading bar animation */
                        .loading-bar {
                          animation: loadingProgress 40s ease-out forwards;
                        }
                        
                        @keyframes loadingProgress {
                          0% { width: 0%; }
                          10% { width: 15%; }
                          20% { width: 25%; }
                          30% { width: 35%; }
                          40% { width: 45%; }
                          50% { width: 55%; }
                          60% { width: 65%; }
                          70% { width: 75%; }
                          80% { width: 85%; }
                          90% { width: 95%; }
                          100% { width: 100%; }
                        }
                        
                        /* Pulsing effect when complete */
                        .loading-bar {
                          animation: loadingProgress 40s ease-out forwards, pulseComplete 1.5s ease-in-out 40s infinite;
                        }
                        
                        @keyframes pulseComplete {
                          0%, 100% { 
                            filter: brightness(1) drop-shadow(0 0 10px rgba(0,255,255,0.8));
                          }
                          50% { 
                            filter: brightness(1.4) drop-shadow(0 0 25px rgba(0,255,255,1)) drop-shadow(0 0 35px rgba(255,0,127,0.8));
                          }
                        }
                        
                        /* 100% indicator flashing - slower */
                        .complete-indicator {
                          animation: flashIndicator 2s ease-in-out 40s infinite;
                        }
                        
                        @keyframes flashIndicator {
                          0%, 100% { 
                            color: rgba(255,0,127,0.5);
                          }
                          50% { 
                            color: rgba(255,255,255,1);
                            text-shadow: 0 0 15px rgba(255,0,127,1);
                          }
                        }
                        
                        /* Energy particles */
                        .particle {
                          opacity: 0;
                          position: absolute;
                          top: 50%;
                          left: 100%;
                          transform: translate(-50%, -50%);
                          pointer-events: none;
                        }
                        
                        .particle-1 {
                          animation: particleBurst1 1.5s ease-out 40s infinite;
                          box-shadow: 0 0 6px rgba(0,255,255,0.8);
                        }
                        
                        .particle-2 {
                          animation: particleBurst2 1.5s ease-out 40.2s infinite;
                          box-shadow: 0 0 6px rgba(255,0,127,0.8);
                        }
                        
                        .particle-3 {
                          animation: particleBurst3 1.5s ease-out 40.4s infinite;
                          box-shadow: 0 0 6px rgba(255,255,255,0.8);
                        }
                        
                        @keyframes particleBurst1 {
                          0% {
                            opacity: 0;
                            transform: translate(-50%, -50%) scale(0);
                          }
                          20% {
                            opacity: 1;
                            transform: translate(-50%, -50%) scale(1.2);
                          }
                          100% {
                            opacity: 0;
                            transform: translate(20px, -10px) scale(0.3);
                          }
                        }
                        
                        @keyframes particleBurst2 {
                          0% {
                            opacity: 0;
                            transform: translate(-50%, -50%) scale(0);
                          }
                          20% {
                            opacity: 1;
                            transform: translate(-50%, -50%) scale(1.2);
                          }
                          100% {
                            opacity: 0;
                            transform: translate(25px, 8px) scale(0.3);
                          }
                        }
                        
                        @keyframes particleBurst3 {
                          0% {
                            opacity: 0;
                            transform: translate(-50%, -50%) scale(0);
                          }
                          20% {
                            opacity: 1;
                            transform: translate(-50%, -50%) scale(1.2);
                          }
                          100% {
                            opacity: 0;
                            transform: translate(15px, -2px) scale(0.3);
                          }
                        }
                      `}</style>
                    </div>
                  </div>
                </div>
              ) : artwork && !imageError ? (
                <img
                  src={artwork}
                  alt="Card artwork"
                  className="w-full h-full object-fill rounded-xl"
                  style={{
                    willChange: 'transform',
                    transform: 'translateZ(0)',
                    imageRendering: 'crisp-edges'
                  }}
                  onLoad={() => {
                    setImageError(false) // Clear any previous error state
                  }}
                  onError={(e) => {
                    const img = e.currentTarget
                    const retryCount = parseInt(img.dataset.retryCount || '0')
                    
                    // Try different strategies based on URL type and retry count
                    if (retryCount < 2) {
                      img.dataset.retryCount = String(retryCount + 1)
                      
                      if (artwork.startsWith('blob:') && retryCount === 0) {
                        // First retry: try reloading the same blob URL
                        setTimeout(() => {
                          img.src = artwork
                        }, 100)
                      } else if (artwork.startsWith('blob:') && retryCount === 1) {
                        // Second retry: blob URL might be stale, show error
                        setImageError(true)
                      } else if (artwork.startsWith('data:')) {
                        // Data URLs should always work, if they don't it's a format issue
                        setImageError(true)
                      } else {
                        // Regular URL failed
                        setImageError(true)
                      }
                    } else {
                      setImageError(true)
                    }
                  }}
                />
              ) : (
                // Show default image when no artwork is provided
                <img
                  src={defaultImage}
                  alt="Default card preview"
                  className="w-full h-full object-fill rounded-xl"
                  style={{
                    willChange: 'transform',
                    transform: 'translateZ(0)',
                    imageRendering: 'crisp-edges'
                  }}
                />
              )}
            </div>
          </div>

          {/* Back of Card */}
          <div className="absolute inset-0 w-full h-full backface-hidden rotate-y-180">
            <div className="relative w-full h-full rounded-2xl border-2 border-cyber-pink/50 shadow-2xl cyber-card-glow-gradient overflow-hidden">
              {/* Holographic overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-cyber-pink/5 via-cyber-purple/5 to-cyber-cyan/5 rounded-2xl z-10" />

              {/* Scanlines - disabled on mobile for performance */}
              {!isMobile && <div className="absolute inset-0 scanlines opacity-20 rounded-2xl z-10" />}

              {/* Back Label */}
              <div className="absolute top-2 left-2 px-2 py-1 bg-cyber-pink/20 border border-cyber-pink/50 rounded text-xs text-cyber-pink font-bold tracking-wider z-10">
                BACK
              </div>

              {/* Static image for the back of the card */}
              <img
                src="/redbackbleed111111.jpg"
                alt="Limited Edition Card Back"
                className="absolute inset-0 w-full h-full object-cover rounded-xl"
              />
              {/* Removed corner accents from the back of the card */}
            </div>
          </div>
        </div>
      </div>

      {/* Flip Instruction */}
      <div className="text-center mt-4">
        <p className="text-xs text-gray-400 tracking-wide">{isFlipped ? "Showing card back" : "Hover to flip card"}</p>
      </div>
    </div>
  )
})
