
let books=JSON.parse(localStorage.getItem("books")||"[]");

function display(){
 const search=document.getElementById("search").value.toLowerCase();
 const filtered=books.map((b,i)=>({...b,i})).filter(b=>
 (b.title+" "+b.author).toLowerCase().includes(search));
 document.getElementById("books").innerHTML=filtered.map(b=>`
 <tr><td>${b.title}</td><td>${b.author}</td>
 <td>${b.borrowed?"Borrowed":"Available"}</td>
 <td><button onclick="toggle(${b.i})">${b.borrowed?"Return":"Borrow"}</button>
 <button onclick="removeBook(${b.i})">Delete</button></td></tr>
 `).join("");
 document.getElementById("count").textContent="Total books: "+books.length;
}
document.getElementById("form").addEventListener("submit",e=>{
 e.preventDefault();
 books.push({
  title:document.getElementById("title").value,
  author:document.getElementById("author").value,
  borrowed:false
 });
 localStorage.setItem("books",JSON.stringify(books));
 e.target.reset();display();
});
function toggle(i){books[i].borrowed=!books[i].borrowed;save();}
function removeBook(i){books.splice(i,1);save();}
function save(){localStorage.setItem("books",JSON.stringify(books));display();}
document.getElementById("search").addEventListener("input",display);
display();
