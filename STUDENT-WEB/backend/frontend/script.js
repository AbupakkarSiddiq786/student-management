document.getElementById("studentForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const studentData = {
    name: document.getElementById("name").value,
    email: document.getElementById("email").value,
    department: document.getElementById("department").value,
    batch: document.getElementById("batch").value,
  };

  const response = await fetch("http://localhost:5000/add-student", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(studentData),
  });

  const result = await response.json();
  document.getElementById("responseMsg").innerText = result.message || result.error;

  document.getElementById("studentForm").reset();
});
