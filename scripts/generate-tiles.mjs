import { writeFile } from 'node:fs/promises'
import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const FAL_KEY = process.env.FAL_KEY
if (!FAL_KEY) {
  console.error('FAL_KEY env var required')
  process.exit(1)
}

const MODEL = 'fal-ai/flux/dev'
const OUT_DIR = resolve(dirname(fileURLToPath(import.meta.url)), '..', 'src', 'assets', 'tiles')

const BASE = 'Traditional Mahjong tile face, top-down photograph, single ivory bone rectangular tile with rounded corners, subtle carved engraving, cream ivory background, isolated on pure white background, centered, no shadow, no text overlay, no watermark, studio lighting, ultra sharp, high detail.'

const TILES = [
  {
    id: 'dragon-red',
    prompt: `${BASE} The tile shows the Chinese character 中 (zhong) carved deeply into the ivory and painted in bright vermilion red lacquer.`,
  },
  {
    id: 'dragon-green',
    prompt: `${BASE} The tile shows the Chinese character 發 (fa) carved deeply into the ivory and painted in emerald jade green.`,
  },
  {
    id: 'dragon-white',
    prompt: `${BASE} The tile shows a simple rectangular blue border frame in the center, thin sapphire blue engraved outline, no character inside, representing the Mahjong white dragon.`,
  },
  {
    id: 'wind-east',
    prompt: `${BASE} The tile shows the Chinese character 東 (dong, east) carved into the ivory and painted in deep black ink brush calligraphy.`,
  },
  {
    id: 'wind-south',
    prompt: `${BASE} The tile shows the Chinese character 南 (nan, south) carved into the ivory and painted in deep black ink brush calligraphy.`,
  },
  {
    id: 'wind-west',
    prompt: `${BASE} The tile shows the Chinese character 西 (xi, west) carved into the ivory and painted in deep black ink brush calligraphy.`,
  },
  {
    id: 'wind-north',
    prompt: `${BASE} The tile shows the Chinese character 北 (bei, north) carved into the ivory and painted in deep black ink brush calligraphy.`,
  },
]

async function generateOne({ id, prompt }) {
  console.log(`→ ${id}: submitting`)
  const res = await fetch(`https://fal.run/${MODEL}`, {
    method: 'POST',
    headers: {
      Authorization: `Key ${FAL_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      prompt,
      image_size: { width: 768, height: 1024 },
      num_inference_steps: 28,
      guidance_scale: 3.5,
      num_images: 1,
      enable_safety_checker: false,
    }),
  })

  if (!res.ok) {
    const text = await res.text()
    throw new Error(`fal returned ${res.status} for ${id}: ${text}`)
  }

  const data = await res.json()
  const url = data?.images?.[0]?.url
  if (!url) throw new Error(`no image url in response for ${id}: ${JSON.stringify(data)}`)

  console.log(`→ ${id}: downloading`)
  const imgRes = await fetch(url)
  if (!imgRes.ok) throw new Error(`download failed ${imgRes.status} for ${id}`)
  const buf = Buffer.from(await imgRes.arrayBuffer())

  const outPath = resolve(OUT_DIR, `${id}.png`)
  await writeFile(outPath, buf)
  console.log(`✓ ${id}: saved ${outPath} (${buf.length} bytes)`)
}

async function main() {
  const only = process.argv.slice(2)
  const tasks = only.length ? TILES.filter((t) => only.includes(t.id)) : TILES

  for (const t of tasks) {
    try {
      await generateOne(t)
    } catch (err) {
      console.error(`✗ ${t.id}:`, err.message)
    }
  }
}

main()
