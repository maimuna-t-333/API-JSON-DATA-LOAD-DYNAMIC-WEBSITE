const handlePost=()=>{
    // console.log('click')
    fetch('https://jsonplaceholder.typicode.com/posts')
    .then(response=>response.json())
    .then(data=>{
        // console.log(data)
        displayPost(data)
    })
}

const displayPost=(posts)=>{
    const postContainer=document.getElementById('postContainer');
    // console.log(post)
    for(const post of posts){
       const div=document.createElement('div');
       div.classList.add('card')
       div.innerHTML=`
       <h1>${post.title}</h1>
       <p>${post.body}</p>
       <button>Details</button>;
       `
       postContainer.appendChild(div)
    }
}

handlePost()