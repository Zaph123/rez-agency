'use client'

import { services } from '@/data/services'

export default function MarqueeStrip() {
  const marqueeContent = [...services, ...services]

  return (
    <div className="w-full overflow-hidden border-y border-rez-border bg-rez-surface py-6">
      {/* Row 1 */}
      <div className="relative mb-4 flex overflow-hidden">
        <div className="marquee-left flex shrink-0 whitespace-nowrap">
          {marqueeContent.map((service, i) => (
            <MarqueeItem
              key={`row1-${i}`}
              name={service.name}
              isLast={i === marqueeContent.length - 1}
            />
          ))}
        </div>
      </div>

      {/* Row 2 */}
      <div className="relative flex overflow-hidden">
        <div className="marquee-right flex shrink-0 whitespace-nowrap">
          {marqueeContent.map((service, i) => (
            <MarqueeItem
              key={`row2-${i}`}
              name={service.name}
              isLast={i === marqueeContent.length - 1}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

function MarqueeItem({
  name,
  isLast,
}: {
  name: string
  isLast: boolean
}) {
  return (
    <div className="flex items-center px-4 py-2 font-syne text-lg font-semibold text-rez-white opacity-60 transition-opacity duration-200 hover:opacity-100">
      <span>{name}</span>

      {!isLast && (
        <span className="ml-4 inline-block text-rez-red">
          •
        </span>
      )}
    </div>
  )
}