import React from 'react'

export default function Avatar({ src, alt, size = 'default', className = '', onClick }) {
  const sizeClasses = {
    default: 'w-8 h-8',
    sm: 'w-6 h-6',
    lg: 'w-12 h-12',
    xl: 'w-16 h-16'
  }

  return (
    <div 
      className={`${sizeClasses[size]} rounded-full overflow-hidden bg-white/20 ${className}`}
      onClick={onClick}
    >
      {src ? (
        <img src={src} alt={alt} className="w-full h-full object-cover" />
      ) : (
        <div className="w-full h-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-semibold">
          {alt?.charAt(0)?.toUpperCase() || '?'}
        </div>
      )}
    </div>
  )
}