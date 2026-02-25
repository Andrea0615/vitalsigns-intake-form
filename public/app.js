//Frontend logic

const form = document.getElementById('patientForm');

form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);
    const data = Object.fromEntries(formData.entries());

     try {
        const response = await fetch('/api/register-patient', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });

        const result = await response.json();
        alert(result.message);

    } catch (error) {
        console.error(error);
        alert("Error submitting form");
    }
});