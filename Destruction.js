// exercuce 8 :  Destruction/// 

const user = { id: 1, name: "Ali", city: "Rabat" };


const { name, city } = user;
console.log(`${name} habite à ${city}`);


const { name: fullName, ...rest } = user;  //Rename name into FullName
console.log(fullName); //Ali
console.log(rest);  //{ id: 1, city: 'Rabat' }  //extracter des values mn objects 


// exercice 9 : 

// katrepresenter une tache asynchrone kata5ode lwa9t

const p = new Promise((resolve) => {
    setTimeout(() => resolve("Opération terminée !"), 2000);
  });
  p.then(result => console.log(result));
  
//   Operation termine va etre execute apres 2 seconds

// exercice 10 : 

async function getUsers() {
    try {
      const res = await fetch("https://jsonplaceholder.typicode.com/users");
      const data = await res.json();
      console.log(data);
    } catch (e) {
      console.error("Erreur :", e.message);  // erreur dans ca de erreurs
    }
  }
  getUsers(); //recuperation des donnes
  

