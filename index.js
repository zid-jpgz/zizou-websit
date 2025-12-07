async function get() {
  const resp = await fetch(
    "https://api.themoviedb.org/3/movie/popular?api_key=deafa2c2680385cc4be5ed8cd69f52b7",
    {
      method: "GET"
    }
  );

  const data = await resp.json();
  console.log(data.results);
  const character= document.getElementById("character");
character.innerHTML+= data.results.map((item)=>`
  <div class=card>
    <h1 class="name">${item.title} </h1>
    <img class="poster" src="https://image.tmdb.org/t/p/w500${item.poster_path}">
   <a href="${item.Url}" target="_blank" class="link"> link of the film </a>
   <a href="https://www.themoviedb.org/"   target="_blank"> TMDB linkn  </a>
    </div>      

`

).join("");
}

get();

async function Airing() {
  const resp=await fetch("https://api.themoviedb.org/3/tv/airing_today?api_key=deafa2c2680385cc4be5ed8cd69f52b7",
{
    method:"GET"
  });
  const data= await resp.json(); 
  console.log(data.results)
  const airing= document.getElementById("airing");
  airing.innerHTML+=data.results.map((film)=>
    `
     <div class="card">
      <h1>${film.name}</h1>
      <img class="poster" src="https://image.tmdb.org/t/p/w500${film.poster_path}">
      <a href="${film.Url}" target="_blank" class="link"> Film</a>
      <a href="https://www.themoviedb.org/tv/airing-today"target="_blank"> TMDB Airing </a>
    </div>  
    `
  ).join("");
}

Airing();





let Popular = document.getElementById("Popular");
Popular.onclick=function(){
  document.body.innerHTML=character.innerHTML
}

let movie = document.getElementById("movie");
movie.onclick=function(){
  document.body.innerHTML=airing.innerHTML
}


















/* headers:{
      "X-Api-Key":" kblv51rcLqPaqPLn5h8R0w==kEPDm5Qc3CAzvaFQ"
    }



   const character= document.getElementById("character");

     character.innerHTML+= data.map((item) => 
    `
    <div class=card>
    <h1>${item.name} </h1>
    <img "src"=${item.image}>

    </div>
    `).join("");
 }
    

 





 api key
deafa2c2680385cc4be5ed8cd69f52b7

    
    
    
    
    
    */


toooken
eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJkZWFmYTJjMjY4MDM4NWNjNGJlNWVkOGNkNjlmNTJiNyIsIm5iZiI6MTc2NDk3NTk5NS44Niwic3ViIjoiNjkzMzY1N2JkNjMxYzMxYTM4NDhlNDczIiwic2NvcGVzIjpbImFwaV9yZWFkIl0sInZlcnNpb24iOjF9.o2HnuLUML7JCirPAAsEbD6apa3hZsQ0DVdVPGZ6I8Rk