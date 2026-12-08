import * as fsCallBack from 'node:fs'

/**
 * [Call Stack] <- readFileSync(...) // push
 * [Call Stack] -> readFileSync(...) // pop
 *
 * [Call Stack] <- console.log(data)
 * [Call Stack] -> console.log(data)
 * [Console] {...}
 *
 * [Call Stack] <- console.log('Other things')
 * [Call Stack] -> console.log('Other things')
 * [Console] 'Other things'
 * // The sync code has been executed
 */

const data = fsCallBack.readFileSync('./data.json', 'utf-8')

console.log('1.\n', data)
console.log('2. Other things')
