const showAlert = (message, type = 'success') => {
  const alertDiv = document.createElement('div');
  alertDiv.className = `alert alert-${type} text-center mt-3`;
  alertDiv.innerText = message;
  document.body.prepend(alertDiv);
  setTimeout(() => alertDiv.remove(), 3000);
};

document.getElementById('signupForm').addEventListener('submit', async (e) => {
  e.preventDefault();

  const firstName = e.target.firstName.value;
  const lastName = e.target.lastName.value;
  const email = e.target.email.value;
  const password = e.target.password.value;
  const repeatPassword = e.target.repeatPassword.value;

  if (password !== repeatPassword) {
    showAlert("Passwords do not match", "danger");
    return;
  }

  try {
    const res = await fetch('/signup', {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({ firstName, lastName, email, password })
    });

    const data = await res.json();
    showAlert(data.message, data.success ? 'success' : 'danger');

    if (data.success) e.target.reset();
  } catch (err) {
    showAlert('An error occurred. Please try again.', 'danger');
    console.error(err);
  }
});
