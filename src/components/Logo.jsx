import { Soup } from 'lucide-react'

export default function Logo({ size = 40 }) {
  return (
    <span
      className="logo-mark"
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <Soup width={Math.round(size * 0.55)} height={Math.round(size * 0.55)} />
    </span>
  )
}