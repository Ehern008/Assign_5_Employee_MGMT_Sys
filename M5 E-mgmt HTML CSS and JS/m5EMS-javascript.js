// Wait for the DOM to be ready before attaching event listeners
document.addEventListener('DOMContentLoaded', () => {
  console.log('The page structure has fully loaded.');

  const addEmpButton = document.getElementById("addEmp");

  if (addEmpButton) {
    addEmpButton.addEventListener("click", function(event) {
      // 1. Prevent the form from submitting and refreshing the page
      event.preventDefault();

      // 2. Retrieve the data entered into each form element
      const eightDigitId = document.getElementById('8d-EmpID').value;
      const fullName = document.getElementById('fullName').value;
      const fourDigitExt = document.getElementById('4ext').value;
      const userEmail = document.getElementById('useremail').value;
      const department = document.getElementById('Dept').value;

      // 3. Print the captured values to the console
      console.log("--- New Employee Submission ---");
      console.log("Employee ID:", eightDigitId);
      console.log("Full Name:", fullName);
      console.log("Extension:", fourDigitExt);
      console.log("Email:", userEmail);
      console.log("Department:", department);

      // Optional: Visual confirmation for the user
      alert("Employee ID " + eightDigitId + " added successfully!");
    });
  }
});