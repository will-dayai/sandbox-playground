#!/usr/bin/env node

import { execSync } from 'child_process'
import { extname } from 'path'
import process from 'process'

let input = ''
process.stdin.setEncoding('utf8')

process.stdin.on('data', (chunk) => {
  input += chunk
})

process.stdin.on('end', async () => {
  const data = JSON.parse(input)

  const fileOperations = ['Write', 'Edit', 'MultiEdit']
  if (!fileOperations.includes(data.tool_name)) {
    process.exit(0)
  }

  const filePath = data.tool_input?.file_path

  if (!filePath) {
    process.exit(0)
  }

  const allowedExtensions = ['.ts', '.tsx', '.js', '.jsx', '.css', '.html']
  const fileExtension = extname(filePath).toLowerCase()

  if (!allowedExtensions.includes(fileExtension)) {
    process.exit(0)
  }

  try {
    const repoRoot = execSync('git rev-parse --show-toplevel', {
      encoding: 'utf8',
    }).trim()

    execSync(`yarn lint:files ${filePath}`, {
      encoding: 'utf8',
      cwd: repoRoot,
    })

    process.exit(0)
  } catch (error) {
    process.stderr.write(error.stdout)

    process.exit(2)
  }
})
