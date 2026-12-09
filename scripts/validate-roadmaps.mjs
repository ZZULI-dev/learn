import { readdirSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { roadmapDefinitionById, roadmapDefinitions } from '../.vitepress/roadmap-definitions.mjs'
import { isRoadmapGraphData } from '../.vitepress/roadmap-schema.mjs'

const roadmapsDir = resolve(process.cwd(), 'src/roadmaps')

function nodeBox(node) {
  const sizes = {
    root: { width: 180, height: 56 },
    main: { width: 168, height: 48 },
    branch: { width: 150, height: 44 },
    note: { width: 208, height: 48 },
  }
  const { width, height } = sizes[node.kind] ?? sizes.branch
  const { x, y } = node.position
  return {
    id: node.id,
    x1: x - width / 2,
    y1: y - height / 2,
    x2: x + width / 2,
    y2: y + height / 2,
  }
}

const files = readdirSync(roadmapsDir)
  .filter((name) => name.endsWith('.json'))
  .sort()

const errors = []

for (const definition of roadmapDefinitions) {
  if (!files.includes(definition.fileName)) {
    errors.push(`Missing registered roadmap file: ${definition.fileName}`)
  }
}

for (const file of files) {
  const fullPath = resolve(roadmapsDir, file)
  let graph
  try {
    graph = JSON.parse(readFileSync(fullPath, 'utf8'))
  } catch (err) {
    errors.push(`${file}: invalid JSON (${err.message})`)
    continue
  }

  if (!isRoadmapGraphData(graph)) {
    errors.push(`${file}: failed roadmap schema validation`)
    continue
  }

  const definition = roadmapDefinitionById.get(graph.id)
  if (!definition || definition.fileName !== file) {
    errors.push(`${file}: id "${graph.id}" does not match roadmap-definitions.mjs`)
  }

  const { width: vw, height: vh } = graph.viewport
  const boxes = graph.nodes.map(nodeBox)
  for (const box of boxes) {
    if (box.x1 < 0 || box.y1 < 0 || box.x2 > vw || box.y2 > vh) {
      errors.push(`${file}: node "${box.id}" exceeds viewport ${vw}x${vh}`)
    }
  }

  const margin = 2
  for (let i = 0; i < boxes.length; i += 1) {
    for (let j = i + 1; j < boxes.length; j += 1) {
      const a = boxes[i]
      const b = boxes[j]
      const overlaps =
        a.x1 < b.x2 + margin &&
        a.x2 + margin > b.x1 &&
        a.y1 < b.y2 + margin &&
        a.y2 + margin > b.y1
      if (overlaps) {
        errors.push(`${file}: nodes "${a.id}" and "${b.id}" overlap`)
      }
    }
  }
}

if (errors.length > 0) {
  console.error('Roadmap validation failed:')
  for (const error of errors) console.error(`- ${error}`)
  process.exit(1)
}

console.log(`Validated ${files.length} roadmaps (schema + viewport + collision checks passed).`)
