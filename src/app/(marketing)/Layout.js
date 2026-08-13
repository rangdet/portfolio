import Link from 'next/link'
import React from 'react'

export default function Layout({ children }) {
  return (
    <div>
      <header>
        <Link href="/">Home</Link>
        <Link href="/">Home</Link>
        <Link href="/">Home</Link>
        <Link href="/">Home</Link>
        <Link href="/">Home</Link>
      </header>
      {children}
    </div>
  )
}
