const users= [
  {
    name: "Alice Johnson",
    speciality: "Artificial Intelligence",
    description: "The simulation of human intelligence processes by machines, focusing on machine learning, natural language processing, and neural networks."
  },
  {
    name: "Dr. Marcus Vance",
    speciality: "Neurology",
    description: "The branch of medicine concerned with the study and treatment of disorders of the nervous system, including the brain and spinal cord."
  },
  {
    name: "Elena Rodriguez",
    speciality: "Cybersecurity",
    description: "The practice of protecting critical systems, networks, and sensitive information from digital attacks and unauthorized access."
  },
  {
    name: "Prof. Liam Chen",
    speciality: "Astrophysics",
    description: "A branch of space science that applies the laws of physics and chemistry to explain the birth, life, and death of stars, planets, and galaxies."
  },
  {
    name: "Sarah Jenkins",
    speciality: "Data Science",
    description: "An interdisciplinary field that uses scientific methods, processes, algorithms, and systems to extract knowledge and insights from structured and unstructured data."
  }
];
var sum=""
var main=document.querySelector("main");
for (var i=0;i<users.length;i++){
    obj=users[i]
    var sum=sum+`<div id="card">
            <img src="./imgref.jpg" alt="DP">
            <h1>${obj.name}</h1>
            <h4>${obj.speciality}</h4>
            <p>${obj.description}</p>
        </div>`
    main.innerHTML=sum;
}