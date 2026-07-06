import { motion } from 'framer-motion'
import type { Tile } from '../../domain/tiles/Tile'
import { getTileImage } from '../assets/tileImages'
import styles from './TileFace.module.css'

const DRAGON_NAMES: Record<string, string> = {
  'dragon-red': 'Red Dragon',
  'dragon-green': 'Green Dragon',
  'dragon-white': 'White Dragon',
}

const WIND_NAMES: Record<string, string> = {
  'wind-east': 'East Wind',
  'wind-south': 'South Wind',
  'wind-west': 'West Wind',
  'wind-north': 'North Wind',
}

function getAccessibleName(tile: Tile, value: number): string {
  if (tile.category === 'number') return `Number ${value} tile`
  if (tile.category === 'dragon') return `${DRAGON_NAMES[tile.typeId] ?? tile.typeId} tile, value ${value}`
  return `${WIND_NAMES[tile.typeId] ?? tile.typeId} tile, value ${value}`
}

interface TileFaceProps {
  tile: Tile
  value: number
  size?: 'lg' | 'md' | 'sm'
  dealIndex?: number
}

export function TileFace({ tile, value, size = 'lg', dealIndex = 0 }: TileFaceProps) {
  const sizeClass = size === 'md' ? styles['tile--md'] : size === 'sm' ? styles['tile--sm'] : ''
  const imageSrc = tile.category === 'number' ? undefined : getTileImage(tile.typeId)
  const imagedClass = imageSrc ? styles['tile--imaged'] : ''

  return (
    <motion.div
      className={`${styles.tile} ${sizeClass} ${imagedClass}`}
      role="img"
      aria-label={getAccessibleName(tile, value)}
      initial={{ opacity: 0, y: 24, rotate: -4, scale: 0.92 }}
      animate={{ opacity: 1, y: 0, rotate: 0, scale: 1 }}
      transition={{ duration: 0.4, delay: dealIndex * 0.08, ease: [0.16, 1, 0.3, 1] }}
    >
      {tile.category === 'number' && (
        <span className={styles.numeral} aria-hidden="true">
          {value}
        </span>
      )}

      {imageSrc && (
        <img
          className={styles.tileImage}
          src={imageSrc}
          alt=""
          aria-hidden="true"
          draggable={false}
        />
      )}

      {tile.category !== 'number' && (
        <span className={styles.valueBadge} aria-hidden="true">
          {value}
        </span>
      )}
    </motion.div>
  )
}
