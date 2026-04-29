// document.URL
// document.header
// document.body
// document.links
// document.getElementById("special")
// document.getElementsByClassName("first")
// document.getElementsByTagName("h2")
// document.querySelector("#special")
// document.querySelectorAll(".first")

var first=document.querySelector('h1')
first.style.color="red";
first.style.fontSize="50px"
first.style.backgroundColor="skyblue"
first.style.textAlign="center"
first.style.borderRadius="20px"
first.style.padding="20px"
first.style.width="400px"
first.style.margin="0 auto"

var p=document.querySelector('p')
p.style.color="yellow"
p.style.fontSize="20px"
p.style.textAlign="center"
p.textContent="My name is sai deva harsha I am from parul university "

var body=document.querySelector('body')
body.style.backgroundColor="skyblue"
body.style.textAlign="center"


var special=document.querySelector('#special')
special.style.color="green"
special.style.fontSize="50px"
special.textContent="Ramba Chicken"
special.style.backgroundColor="skyblue"
special.style.textAlign="center"
special.style.borderRadius="20px"
special.style.padding="20px"
special.style.width="400px"
special.style.margin="0 auto"

var a=document.querySelector('a')
a.setAttribute('href','https://facebook.com')

var p=document.createElement('p')
p.textContent="My friend name is FAHHH"
document.body.appendChild(p)

const img=document.createElement('img')
img.setAttribute('src','pu.jpg')
img.style.width="300px"
img.style.height="200px"
document.body.appendChild(img)

var f1=document.querySelectorAll('h1')
f1[0].style.color="purple"
f1[1].style.color="red"
f1[1].style.textAlign="center"

f1[0].style.fontSize="30px"
f1[1].style.fontSize="40px"

var f2=document.querySelectorAll('ul li')
f2[0].style.color="purple"
f2[1].style.color="red"
f2[2].style.color="blue"
f2[3].style.color="yellow"


var f3=document.querySelectorAll('ol li')
f3[0].style.color="purple"
f3[1].style.color="red"
f3[2].style.color="blue"
f3[3].style.color="yellow"
