import React from 'react'

export default function Card({ children, variant = 'default', className = '', ...props }) {
  const variants = {
    default: 'glass rounded-lg shadow-card',
    gig: 'glass rounded-lg shadow-card p-4',
    project: 'glass rounded-lg shadow-card p-4',
    profile: 'glass rounded-lg shadow-card p-6'
  }

  return (
    <div className={`${variants[variant]} ${className}`} {...props}>
      {children}
    </div>
  )
}