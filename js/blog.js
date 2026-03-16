fetch("data/blog.json")
.then(res => res.json())
.then(data => {

let html = "";

data.forEach(post => {

html += `
<h3>${post.title}</h3>
<p>${post.date}</p>
<p>${post.text}</p>
<hr>
`;

});

document.getElementById("blog").innerHTML = html;

});

