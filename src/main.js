import * as fsCallBack from 'node:fs'
import * as fsPromise from 'node:fs/promises'

/**
 * [Call Stack] <- fsCallBack.readFile(..., (error, data) => {...})
 * [Call Stack] -> fsCallBack.readFile(..., (error, data) => {...})
 * [Work Queue] <- (error, data) => {...} // callback function
 *
 * [Call Stack] <- fsPromise.readFile(..., (error, data) => {...})
 * [Call Stack] -> fsPromise.readFile(..., (error, data) => {...})
 * [Work Queue] <- (error, data) => {...} // libuv ⚠️
 * // The sync code has been executed
 *
 * ******************** Event Loop ********************
 * [Work Queue] -> () => {...} // callback function
 * [Work Queue] -> (error, data) => {...} // libuv ⚠️ ???
 */

fsCallBack.readFile('./data.json', 'utf-8', (error, data) => {
  console.log('1.? callback')
  if (error) {
    console.log(error.message)
  }
  console.log(data)
})

const data = await fsPromise.readFile('./data.json', 'utf-8')
console.log('2.? \n', data)
