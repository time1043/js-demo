/**
 * [Call Stack] <- setTimeout(() => {...})
 * [Call Stack] -> setTimeout(() => {...})
 * [Work Queue] <- () => {...} // callback function
 *
 * [Call Stack] <- resolve()
 * [Call Stack] -> resolve()
 *
 * [Call Stack] <- then(() => {...})
 * [Call Stack] -> then(() => {...})
 * [Microtask Queue] <- () => {...} // promise resolve
 *
 * [Call Stack] <- console.log('Other things')
 * [Call Stack] -> console.log('Other things')
 * [Console] 'Other things'
 * // The sync code has been executed
 *
 * ******************** Event Loop ********************
 * [Microtask Queue] -> () => {...} // promise resolve
 * [Call Stack] <- console.log('Promise')
 * [Call Stack] -> console.log('Promise')
 * [Console] 'Promise'
 *
 * [Work Queue] -> () => {...} // callback function
 * [Call Stack] <- console.log('timeout')
 * [Call Stack] -> console.log('timeout')
 * [Console] 'timeout'
 */

setTimeout(() => {
  console.log('3. timeout')
}, 10)

Promise.resolve().then(() => console.log('2. Promise'))

console.log('1. Other things')
