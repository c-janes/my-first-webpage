document.addEventListener('DOMContentLoaded', () => {
  // 1. Project filter on projects.html
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('[data-category]');

  if (filterButtons.length > 0 && projectCards.length > 0) {
    filterButtons.forEach((button) => {
      button.addEventListener('click', () => {
        const selectedCategory = button.getAttribute('data-filter');

        filterButtons.forEach((btn) => {
          btn.classList.remove('active');
          btn.setAttribute('aria-pressed', 'false');
        });
        button.classList.add('active');
        button.setAttribute('aria-pressed', 'true');

        projectCards.forEach((card) => {
          const cardCategory = card.getAttribute('data-category');
          const matches = selectedCategory === 'all' || cardCategory === selectedCategory;
          card.hidden = !matches;
        });
      });
    });
  }

  // 2. Form validation on about.html
  const form = document.querySelector('#contact-form');
  if (form) {
    const nameInput = document.querySelector('#full-name');
    const emailInput = document.querySelector('#email-address');
    const messageInput = document.querySelector('#user-message');

    const nameError = document.querySelector('#name-error');
    const emailError = document.querySelector('#email-error');
    const messageError = document.querySelector('#message-error');
    const formStatus = document.querySelector('#form-status');

    function setFieldError(input, errorElement, message) {
      if (message) {
        input.setAttribute('aria-invalid', 'true');
        errorElement.textContent = message;
      } else {
        input.removeAttribute('aria-invalid');
        errorElement.textContent = '';
      }
    }

    function validateName() {
      if (nameInput.value.trim() === '') {
        setFieldError(nameInput, nameError, 'Error: Please enter your full name.');
        return false;
      }
      setFieldError(nameInput, nameError, '');
      return true;
    }

    function validateEmail() {
      const value = emailInput.value.trim();
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (value === '' || !emailPattern.test(value)) {
        setFieldError(emailInput, emailError, 'Error: Please enter a valid email address.');
        return false;
      }
      setFieldError(emailInput, emailError, '');
      return true;
    }

    function validateMessage() {
      if (messageInput.value.trim() === '') {
        setFieldError(messageInput, messageError, 'Error: Please enter a message before submitting.');
        return false;
      }
      setFieldError(messageInput, messageError, '');
      return true;
    }

    nameInput.addEventListener('input', validateName);
    emailInput.addEventListener('input', validateEmail);
    messageInput.addEventListener('input', validateMessage);

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      formStatus.textContent = '';

      const isNameValid = validateName();
      const isEmailValid = validateEmail();
      const isMessageValid = validateMessage();

      if (isNameValid && isEmailValid && isMessageValid) {
        formStatus.textContent = 'Thank you! Your message has been validated and sent.';
        form.reset();
        [nameInput, emailInput, messageInput].forEach((field) => {
          field.removeAttribute('aria-invalid');
        });
      } else {
        const firstInvalid = form.querySelector('[aria-invalid="true"]');
        if (firstInvalid) {
          firstInvalid.focus();
        }
      }
    });
  }

  // 3. Optional Bonus: GitHub API fetch on projects.html
  const githubContainer = document.querySelector('#github-profile');
  if (githubContainer) {
    const username = 'c-janes';

    fetch(`https://api.github.com/users/${username}`)
      .then((response) => {
        if (!response.ok) {
          throw new Error(`GitHub API error: ${response.status}`);
        }
        return response.json();
      })
      .then((data) => {
        githubContainer.innerHTML = `
          <p><strong>@${data.login}</strong>${data.bio ? ` — ${data.bio}` : ''}</p>
          <p>Public Repos: ${data.public_repos} | Followers: ${data.followers}</p>
          <p><a href="${data.html_url}" target="_blank" rel="noopener noreferrer">Open GitHub Profile</a></p>
        `;
      })
      .catch(() => {
        githubContainer.innerHTML = '<p>Unable to load GitHub profile data right now.</p>';
      });
  }
});
