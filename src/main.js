function getUserPost(callback) {
  const data = [
    { user: 'oswin', post: 'js' },
    { user: 'oswin', post: 'react' },
  ]

  callback(data)
}

getUserPost((userPost) => {
  console.log(userPost)
})
// getUserPost(function (userPost) {
//   console.log(userPost)
// })
