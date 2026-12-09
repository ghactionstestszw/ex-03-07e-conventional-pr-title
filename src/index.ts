// Entry point bundled into dist/index.js. Keep it to this one call:
// tests import main.ts, so importing them never runs the action.
import { run } from './main.js'

run()
