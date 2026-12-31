import assert from 'node:assert/strict'
import test from 'node:test'
import { createElement, Fragment } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { LiftPlate, railDrop } from '../../src/projects/plates/lift'
import { PrintPlate, sectionOf } from '../../src/projects/plates/print'
import { MountSection } from '../../src/projects/plates/mount'
import { CameraPlate } from '../../src/projects/plates/camera'
import { Traces, traceFor } from '../../src/projects/plates/traces'
import { cases } from '../../src/projects/review'
import { lift } from '../../src/projects/rover'
import { printRun } from '../../src/projects/ghost'
import { cameraTest } from '../../src/projects/cooling'
import type { ProjectKey, Values } from '../../src/projects/types'

const near = (x: number, y: number, tolerance = 1e-9) =>
  assert.ok(Math.abs(x - y) < tolerance, x + ' vs ' + y)
const finite = (chart: ReturnType<typeof traceFor>) => {
  for (const line of chart.series)
    for (const [x, y] of line.points) {
      assert.ok(x >= 0 && x <= 1, 'horizontal extent ' + x)
      assert.ok(y >= chart.minY - 1e-9 && y <= chart.maxY + 1e-9, 'vertical extent ' + y)
    }
}

test('Hoist deflection obeys the simply supported elastic line under both loads', () => {
  for (const revised of [false, true])
    for (const section of [0, 1, 2, 3]) {
      const v = { section }
      const loads = traceFor('rover', v, revised, 1)
      const demand = traceFor('rover', v, revised, 2)
      finite(loads)
      finite(demand)
      for (const t of [0, 0.3, 0.7, 1]) {
        const q = lift(section, revised, t)
        near(loads.series[0].at(t), q.P)
        near(loads.series[1].at(t), q.tension)
        near(demand.series[0].at(t), (q.stress / 30) * 100)
        near(demand.series[1].at(t), (q.sag / 2) * 100)
        for (const u of [0, 0.07, 0.25, 0.5, 0.61, 0.92, 1]) {
          const x = 3 * Math.min(u, 1 - u)
          const point = (q.P * x * (27 - 4 * x * x)) / 48
          const rail = (q.w * x * (27 - 6 * x * x + x ** 3)) / 24
          near(railDrop(u, q.sag, q.ownSag), (1000 * (point + rail)) / (200e9 * q.I))
        }
      }
    }
})

test('Print geometry is sampled in millimeters, including both sides of the return', () => {
  for (const revised of [false, true])
    for (const profile of [0, 1, 2]) {
      const c = cases.ghost(revised)
      for (const mass of [0.15, 0.4])
        for (const stiffness of [40, 120]) {
          const v = { ...c.start, mass, stiffness, profile }
          const q = printRun(v, revised)
          const strip = sectionOf(q)
          const chart = traceFor('ghost', v, revised, 1)
          const release = traceFor('ghost', v, revised, 2)
          finite(chart)
          finite(release)
          assert.equal(strip.vertices.length, 481)
          for (const [i, p] of strip.vertices.entries()) {
            const u = i / 480
            near((p.x - 352) / 44, q.edge(0.12 * u).distance, 0.00012)
            near((346 - p.y) / 88, chart.series[0].at(u), 0.000058)
          }
          const cut = 0.013 / 0.12
          if (revised) {
            near(chart.series[1].at(cut - 1e-7), 0.4)
            near(chart.series[1].at(cut), 0)
            near(chart.series[0].at(cut), chart.series[0].at(cut - 1e-7), 0.00002)
          } else near(chart.series[1].at(cut), 0.4)
          assert.equal(release.series[0].points.length, 241)
          for (const u of [0, 0.137, 0.25, 0.7, 1]) {
            const live = c.run(v).live(u)
            near(release.series[0].at(u), live.find((m) => m.key === 'release')!.value)
            near(release.series[1].at(u), live.find((m) => m.key === 'fit')!.value)
          }
        }
    }
})

test('All 126 cooling settings show the actual transient, even with no forced flow', () => {
  for (const revised of [false, true])
    for (const repair of [0, 1, 2])
      for (let speed = 0; speed <= 20; speed++) {
        const v = { ...cases.cooling(revised).start, repair, speed }
        const q = cameraTest(v, revised)
        const heat = traceFor('cooling', v, revised, 1)
        const air = traceFor('cooling', v, revised, 2)
        finite(heat)
        finite(air)
        for (const u of [0, 0.08, 0.5, 1]) {
          const frame = q.at(1800 * u)
          near(heat.series[0].at(u), frame.module)
          near(heat.series[1].at(u), frame.sink)
        }
        if (!speed) {
          assert.equal(air.stopped, true)
          assert.equal(air.series.length, 0)
          assert.match(air.note, /natural convection/)
        } else {
          near(air.marker! * air.maxX, 1000 * q.flow)
          for (const branch of air.series) near(branch.at(air.marker!), q.head)
        }
      }
})

test('Drawings and plots for submitted and worked replays have independent SVG references and disclose no key', () => {
  const plates = { rover: LiftPlate, ghost: PrintPlate, cooling: CameraPlate }
  const show = (id: ProjectKey, v: Values, revised: boolean, t: number) => {
    const props = { id, v, revised, t }
    return createElement(
      'svg',
      null,
      createElement(plates[id], props),
      ...[1, 2].map((view) => createElement(Traces, { ...props, key: view, view, small: t < 1 })),
    )
  }
  for (const id of Object.keys(plates) as ProjectKey[])
    for (const revised of [false, true]) {
      const c = cases[id](revised)
      const markup = renderToStaticMarkup(
        createElement(Fragment, null, show(id, c.start, revised, 0), show(id, c.start, revised, 1)),
      )
      const ids = Array.from(markup.matchAll(/id="([^"]+)"/g), (m) => m[1])
      assert.equal(ids.length, new Set(ids).size)
      assert.ok(ids.length > 0)
      for (const [, key] of markup.matchAll(/url\(#([^)]+)\)/g)) assert.ok(ids.includes(key), key)
      assert.doesNotMatch(
        markup,
        /NaN|Infinity|undefined|lightest|minimum power|optimum|correct answer|K\/W| kW|16 kN|71\.176|100\.66/,
      )
    }
})

test('The joint section changes state only when clamp reaches zero and marks near-zero readings', () => {
  const read = (load: number) => renderToStaticMarkup(createElement(MountSection, { load }))
  const service = read(8)
  assert.match(service, /The joint is closed/)
  assert.match(service, /14 kN/)
  assert.match(service, /6 kN/)
  assert.doesNotMatch(service, /16 kN/)
  const under = read(16 - 1e-7)
  assert.match(under, /The joint is closed/)
  assert.match(under, /&lt;0\.0001 kN/)
  assert.match(read(16), /The joint is just opening/)
  assert.match(read(16.1), /The joint is open/)
  assert.match(read(20), /0 kN/)
})
