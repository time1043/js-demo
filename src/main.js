function getUserPost(callback) {
  const data = [
    { user: 'oswin', post: 'js' },
    { user: 'oswin', post: 'react' },
  ]

  console.log('1. ...')
  setTimeout(() => {
    console.log('3. 1s later ...')

    setTimeout(() => {
      console.log('5. 1s later ...')

      setTimeout(() => {
        console.log('7. 1s later ...')

        callback(data)
      }, 1000)
      console.log('6. ...')
    }, 1000)
    console.log('4. ...')
  }, 1000)
  console.log('2. ...')
}

getUserPost((userPost) => {
  console.log('8. ...')
  console.log(userPost)
})
