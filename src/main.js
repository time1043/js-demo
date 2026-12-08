import * as fsCallBack from 'node:fs'

/**
 * [Call Stack] <- readFile(..., (error, data) => {...})
 * [Call Stack] -> readFile(..., (error, data) => {...})
 * [Work Queue] <- (error, data) => {...} // callback function
 *
 * [Call Stack] <- console.log('Other things')
 * [Call Stack] -> console.log('Other things')
 * [Console] 'Other things'
 * // The sync code has been executed
 *
 * ******************** Event Loop ********************
 * [Call Stack] <- console.log(data)
 * [Call Stack] -> console.log(data)
 * [Console] {...}
 */

fsCallBack.readFile('./data.json', 'utf-8', (error, data) => {
  // Maybe time-consuming
  if (error) {
    console.log('(2.)\n', error.message)
  }
  console.log('3.\n', data)
})

console.log('1. Other things')
