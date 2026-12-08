function getUserPost(callback) {
  const data = [
    { user: 'oswin', post: 'js' },
    { user: 'oswin', post: 'react' },
  ]

  console.log('1. ...')
  setTimeout(() => {
    console.log('3. 1s later ...')
    callback(data)
  }, 1000)
  console.log('2. ...')
}

getUserPost((userPost) => {
  console.log('4. ...')
  console.log(userPost)
})
