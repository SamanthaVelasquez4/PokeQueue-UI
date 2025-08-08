import React from "react"

export function Dialog({ open, onOpenChange, children }) {
  if (!open) return null
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40"
      onClick={onOpenChange}
    >
      <div
        className="bg-white rounded-lg shadow-lg p-6"
        onClick={e => e.stopPropagation()}
      >
        {children}
      </div>
    </div>
  )
}