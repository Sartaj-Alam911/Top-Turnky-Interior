const contentDiv = document.getElementById("mainBody");

function loadContent(fileName) {
  fetch(fileName)
    .then((response) => {
      if (!response.ok) {
        throw new Error("Network response was not ok");
      }
      return response.text();
    })
    .then((data) => {
      contentDiv.innerHTML = data; // Load the HTML content
      const scriptFile = `src/renderer/${fileName
        .replace("../", "")
        .replace(".html", ".js")}`; 

      loadScript(scriptFile);
    })
    .catch((error) => {
      console.error("Error loading the HTML file:", error);
      contentDiv.innerHTML = "<p>Failed to load content.</p>"; // Error handling
    });
}
function loadScript(scriptFile) {
  const script = document.createElement("script");
  script.src = scriptFile;
  script.onload = () => console.log(`${scriptFile} loaded successfully.`);
  script.onerror = () => console.error(`Error loading ${scriptFile}.`);
  document.body.appendChild(script); // Append the script to the body
}
// Load home.html on initial page load
document.addEventListener("DOMContentLoaded", () => {
  loadContent("../home.html"); // Automatically load home.html
  console.info("home loaded");
});

// Add click event listeners for navigation links
document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", function (event) {
    event.preventDefault(); // Prevent default anchor click behavior

    const fileName = this.getAttribute("data-file"); // Get the filename from data attribute
    loadContent(fileName); // Load the specified content
  });
});
