document
  .getElementById("applicationForm")
  .addEventListener("submit", async function (e) {

    e.preventDefault();

    const formData = {
      name: document.getElementById("name").value,
      email: document.getElementById("email").value,
      phone: document.getElementById("phone").value
    };

    try {

      const response = await fetch(
        "http://localhost:3000/submit-application",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(formData)
        }
      );

      const data = await response.json();

      alert(data.message);

    } catch (error) {

      console.log(error);
      alert("Something went wrong");

    }

});