// HEADER //
const header = document.createElement("header");
header.setAttribute("style", "background:blue; color:white; padding:15px; text-align:center; font-size:22px;");

header.textContent = "My JavaScript Website";
header.appendChild(nav);
document.body.appendChild(header);

// --- MAIN ---
const main = document.createElement("main");
main.setAttribute("style", "padding:20px;");
document.body.appendChild(main);

// --- WELCOME TEXT ---
const welcomeText = document.createElement("h2");
welcomeText.textContent = "Welcome to Home Page";  
welcomeText.setAttribute("style", "text-align:center; margin-bottom:20px;");
main.appendChild(welcomeText);

// --- DIV INSIDE MAIN ---
const divBox = document.createElement("div");
divBox.setAttribute("style", "border:1px solid #333; padding:15px; width:300px; margin:auto;");
main.appendChild(divBox);

// --- ORDERED LIST INSIDE DIV ---
const ol = document.createElement("ol");
const items = ["Item One", "Item Two", "Item Three"];
items.forEach(item => {
    const li = document.createElement("li");
    li.textContent = item;
    ol.appendChild(li);
});
divBox.appendChild(ol);

// Header//
const header = document.createElement("header");
header.textContent = "Welcome to my website JS";
header.setAttribute("style", "background: blue; color: white; padding: 15px; font-size: 20px;");
document.body.appendChild(header);

// Sidebar nav//
const sidebar = document.createElement("nav");
sidebar.setAttribute("style", `
  background-color: black;
  width: 200px;
  height: 100vh;
  position: fixed;
  top: 0;
  left: 0;
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 15px;
`);

// Links
const links = ["Home", "Service", "About Us", "Contact Us"];
links.forEach(text => {
  const link = document.createElement("a");
  link.textContent = text;
  link.setAttribute("href", "#");
  link.setAttribute("style", "color: white; text-decoration: none; font-weight: bold;");
  
  // Mouseover effect
  link.addEventListener("mouseover", () => {
    link.style.color = "yellow";
  });
  
  link.addEventListener("mouseout", () => {
    link.style.color = "white";
  });

  sidebar.appendChild(link);
});

document.body.appendChild(sidebar);
