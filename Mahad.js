// header//
const header = document.createElement("header");
header.textContent= "Welcome to my website js"
header.setAttribute("style", "background: blue; color: white; padding: 15px; font-size: 20px; text-align: center;");
document.body.appendChild(header);
// MENU BUTTON//
const menuBtn = document.createElement("button");
menuBtn.innerHTML = "☰";
menuBtn.setAttribute("style", "position: fixed; top: 15px; left: 15px; z-index: 1000; font-size: 24px;");
document.body.appendChild(menuBtn);
// SIDEBAR//
const sidebar = document.createElement("nav");
sidebar.setAttribute("style", `
  background-color: black;
  width: 200px;
  height: 100vh;
  position: fixed;
  top: 0;
  left: -220px;
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 15px;
  transition: left 0.3s ease;
`);
document.body.appendChild(sidebar);

// SHOW/HIDE sidebar on click
menuBtn.addEventListener("click", () => {
 sidebar.style.left = sidebar.style.left === "0px" ? "-220px" : "0px";
});

// LINKS
const links = ["Home", "Service", "About Us", "Contact Us"];
links.forEach(text => {
  const link = document.createElement("a");
  link.textContent = text;
  link.setAttribute("href", "#");
  link.setAttribute("style", "color: white; text-decoration: none; font-weight: bold;");
  
  // Hover effects
  link.addEventListener("mouseover", () => {
    link.style.color = "yellow";
  });
  link.addEventListener("mouseout", () => {
    link.style.color = "white";
  });

  sidebar.appendChild(link);
});

 // MAIN CONTENT//
const main = document.createElement("main");
main.setAttribute("style", "margin-left: 220px; padding: 30px;");

// Welcome title
const welcome = document.createElement("h2");
welcome.textContent = "Welcome to Home Page";
main.appendChild(welcome);

// Paragraph
const para = document.createElement("p");
para.textContent = "This is a simple JavaScript website with a sidebar navigation.";
main.appendChild(para);

// List items
const ol = document.createElement("ol");
const items = ["HTML Basics", "CSS Styling", "JavaScript Logic"];
items.forEach(item => {
  const li = document.createElement("li");
  li.textContent = item;
  ol.appendChild(li);
});
main.appendChild(ol);
 document.body.appendChild(main);
