async function getUserPost(callback) {
  const data = [
    { user: 'oswin', post: 'js' },
    { user: 'oswin', post: 'react' },
  ]

  await new Promise((resolve) =>
    setTimeout(() => {
      console.log('3. 1s later ...')
      resolve()
    }, 1000),
  )
  console.log('4. ...')

  await new Promise((resolve) =>
    setTimeout(() => {
      console.log('5. 1s later ...')
      resolve()
    }, 1000),
  )
  console.log('6. ...')

  await new Promise((resolve) =>
    setTimeout(() => {
      console.log('7. 1s later ...')
      resolve()
    }, 1000),
  )

  return data
}

console.log('1. ...')
console.log('2. ...')

getUserPost().then((userPost) => {
  console.log('8. ...')
  console.log(userPost)
})
