import { useRef, useState, useEffect } from 'react'

type Props = {
  isExpanded: boolean
  onClick: () => void
}

const NavButton = ({ isExpanded, onClick }: Props) => {
  const containerRef = useRef<HTMLDivElement>(null)
  const middleBarRef = useRef<HTMLDivElement>(null)
  const [rotation, setRotation] = useState(0)
  const [scale, setScale] = useState(1)

  useEffect(() => {
    if (containerRef.current && middleBarRef.current) {
      // W = width of the button (and the horizontal bars)
      const W = containerRef.current.offsetWidth

      // use gap between bars from computed styles
      const computedStyle = window.getComputedStyle(containerRef.current)
      const gap = parseFloat(computedStyle.gap)

      // bar height read from the rendered bar, so it follows the h-0.5 class
      const barHeight = middleBarRef.current.offsetHeight

      // H = vertical distance from center of top bar to center of bottom bar
      // This forms the height of the side right triangles
      // Path: half top bar + gap + full middle bar + gap + half bottom bar
      const H = barHeight * 2 + gap * 2

      // Calculate rotation angle using inverse tangent (arctan)
      // For the right triangle: tan(θ) = opposite/adjacent = H/W
      // Therefore: θ = arctan(H/W)
      // Convert from radians to degrees: multiply by (180/π)
      const rotationDeg = Math.atan(H / W) * (180 / Math.PI)

      // Calculate scale factor using Pythagorean theorem
      const scaleFactor = Math.sqrt(W * W + H * H) / W

      setRotation(rotationDeg)
      setScale(scaleFactor)
    }
  }, [])

  return (
    <div
      ref={containerRef}
      className="w-8 flex flex-col gap-1.5 cursor-pointer"
      onClick={onClick}
    >
      <div
        className="w-full h-0.5 bg-black rounded-sm transition-all duration-300 ease-in-out origin-right"
        style={{ transform: isExpanded ? `rotate(-${rotation}deg) scale(${scale})` : 'rotate(0deg) scale(1)' }}
      />
      <div
        ref={middleBarRef}
        className={`w-full h-0.5 bg-black rounded-sm transition-all duration-300 ease-in-out ${isExpanded ? "opacity-0" : "opacity-100"}`}
      />
      <div
        className="w-full h-0.5 bg-black rounded-sm transition-all duration-300 ease-in-out origin-right"
        style={{ transform: isExpanded ? `rotate(${rotation}deg) scale(${scale})` : 'rotate(0deg) scale(1)' }}
      />
    </div>
  )
}
export default NavButton;