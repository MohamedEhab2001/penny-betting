const modules = import.meta.glob('../../assets/tiles/*.png', {
  eager: true,
  query: '?url',
  import: 'default',
}) as Record<string, string>

const byTypeId: Record<string, string> = Object.fromEntries(
  Object.entries(modules).map(([path, url]) => {
    const typeId = path.split('/').pop()!.replace(/\.png$/, '')
    return [typeId, url]
  }),
)

export function getTileImage(typeId: string): string | undefined {
  return byTypeId[typeId]
}
