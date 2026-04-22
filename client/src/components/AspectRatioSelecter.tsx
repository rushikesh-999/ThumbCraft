import { RectangleHorizontal, RectangleVertical, Square } from 'lucide-react'
import { aspectRatios, type AspectRatio } from '../assets/assets'

const AspectRatioSelecter = ({ value, onChange }: { value: AspectRatio, onChange: (ratio: AspectRatio) => void }) => {

  const iconMap = {
    '16:9': <RectangleHorizontal className='size-6' />,
    '1:1': <Square className='size-6' />,
    '9:16': <RectangleVertical className='size-6' />,
  } as Record<AspectRatio, React.ReactNode>

  return (
    <div className="space-y-2">
      <label className='block text-sm font-medium text-zinc-200'>Aspect Ratio</label>

      <div className='flex flex-wrap gap-2'>
        {aspectRatios.map((ratio) => {
          const selected = value === ratio;

          return (
            <button key={ratio} type='button' onClick={() => onChange(ratio)} className={`flex items-center gap-2 px-3 py-2 rounded-lg border ${selected ? 'border-pink-500 bg-pink-500/10' : 'border-white/10 hover:border-white/20'} text-zinc-200 hover:bg-white/5 transition-colors`}   >
              {iconMap[ratio]}
              <span className='tracking-widest'>{ratio}</span>
            </button>
          )
        })}
      </div>

    </div>

  )
}

export default AspectRatioSelecter