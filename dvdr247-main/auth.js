// =========================================================
//          KONFIGURACJA DANYCH LOGOWANIA
//    Zmień poniższe wartości na swoje dane logowania.
//    Możesz dodać więcej użytkowników do tablicy.
// =========================================================

const VALID_CREDENTIALS = [
    { username: "dvdr6", password: "Omaes" },
    { username: "mrsz", password: "qwerty" },
    { username: "niepokonany", password: "zaq1@WSX" },
    { username: "rF8gNkP3wT", password: "zL9cBjY6vS" },
    { username: "mA1dXhQ4kJ", password: "pR7sTfW2nC" },
    { username: "vY6eZbM9gL", password: "hK3xNdA5wQ" },
    { username: "cS2jTnF8pR", password: "bW4mVyX1gJ" },
    { username: "dH5kLqA7eZ", password: "tN9cRfS3xM" },
    { username: "wQ3bYgK6nP", password: "vJ8dXhW2sL" },
    { username: "fM7eTdZ4cA", password: "kR1gNbQ9pY" },
    { username: "nX9sWjV5hL", password: "mA6cTfK3eR" },
    { username: "gP2dYkS8wQ", password: "bJ4xZnM7vH" },
    { username: "kL6hRbF1tN", password: "qW9eDgA5cX" },
    { username: "sA4mVnQ3pJ", password: "zY7kTxH8wL" },
    { username: "xR8cWdK5gS", password: "hN2bFjM6eP" },
    { username: "tQ1eZfY9nA", password: "vL4gXkS7cW" },
    { username: "pJ5bMhR2dK", password: "wA8sTnQ3xY" },
    { username: "mH3gNcV6fL", password: "kR9dWjZ4eP" },
    { username: "cY7xTkA1sQ", password: "bJ5hMnF8gW" },
    { username: "vS9dLfW4nR", password: "tX2eKbQ6pZ" },
    { username: "hA6gPjM3cY", password: "wN8sVdR5kL" },
    { username: "nW2kXhS7fJ", password: "qA4bTgY9eM" },
    { username: "dR5eLcQ8pN", password: "zK1mWjV3xH" },
    { username: "gM4sYnF6tA", password: "vP7cRdX2wQ" },
    { username: "kJ8bZhW1eL", password: "hS3gNfK9mY" },
    { username: "xN6dTkR4cP", password: "bA5eWjQ7sV" },
    { username: "wL3gMbY9hJ", password: "tR8cXnF2dK" },
    { username: "sP1eVdA5nQ", password: "mW6kZhS4gL" },
    { username: "fY7cRkX3tJ", password: "qN9bMdW1pA" },
    { username: "bH4gLnS8eZ", password: "vK2xTfR6cY" },
    { username: "tA9dWjQ5mP", password: "hL3gNkX7sR" },
    { username: "nR6eMcY2fJ", password: "wS8bVdA4kZ" },
    { username: "kX1hTgP7nL", password: "qA5cWjM9eR" },
    { username: "vQ4bZfS3dY", password: "mK8gNhR6xP" },
    { username: "gW7eLkA1cJ", password: "tN4sXdQ9bV" },
    { username: "hM2cRnY5fS", password: "pL7eWgK3xZ" },
    { username: "dJ9bTxQ6nA", password: "wR1gMhS8cV" },
    { username: "xK5eZdP3sL", password: "bY4cNfW7tQ" },
    { username: "mS8gVhR2kJ", password: "nA6dXjQ9eP" },
    { username: "fL3cWnY7tZ", password: "vK1bMgS5hR" },
    { username: "qP6dTkA4eN", password: "wJ9cXhR2sY" },
    { username: "bR1gMfV8nL", password: "tA5eZdK3xQ" },
    { username: "hY4cNjS7pW", password: "kL2gRbQ6mV" },
    { username: "nX9eTdW5fJ", password: "sP3cYhA8kZ" },
    { username: "vA2gKnR6mS", password: "qW7bXjL1eT" },
    { username: "dL8cZfQ4hP", password: "wN5eTgK9sY" },
    { username: "kJ3bMdX7nR", password: "vA1gWhS6cQ" },
    { username: "tP6eYkA2fL", password: "hR9cNjV4xZ" },
    { username: "mW5gSbQ8dK", password: "nJ3eXhR7sP" },
    { username: "xA4cTnY1gV", password: "bL6dWfK9mQ" },
    { username: "sR7eMkZ3hJ", password: "qP2cNgX5tY" },
    { username: "fN8dVjS4wA", password: "kL1bRhQ7eZ" },
    { username: "gQ2eWcK6mP", password: "vJ9dXnA3sT" },
    { username: "hY5bTgR8fL", password: "wS4cZkM1nQ" },
    { username: "nA3dMhV7eJ", password: "tP6gXbQ2kY" },
    { username: "xL9cNfS5wR", password: "bK8eYjA4mZ" },
    { username: "vW1gTdQ6hP", password: "sR3cMnX9fL" },
    { username: "kJ4bZeY7nA", password: "qW2dVhK5gS" },
    { username: "mP8cRgA3tL", password: "hN6eXfS1wQ" },
    { username: "dS5eWkQ9bJ", password: "vY4gMnR7cZ" },
    { username: "fA2cTjV6hP", password: "nL8dXbK3sW" },
    { username: "gR7eMhS1kQ", password: "tJ5cYnA9fZ" },
    { username: "bN3dWgX4mL", password: "wP6eVkR2hS" },
    { username: "xQ9cZfA7tJ", password: "kY1gMdS5nR" },
    { username: "hL4bTnK8eP", password: "vW3cXjQ6gA" },
    { username: "sJ6eMdY2fR", password: "nA9bVhK4wZ" },
    { username: "mR1gWcS5kL", password: "qP7dXnT3eJ" },
    { username: "vN8eZfA4hQ", password: "bS2cYgR6mW" },
    { username: "dK3bTjX9nP", password: "wL5eVhA1kZ" },
    { username: "fQ6cMgS7tJ", password: "hR4dYnK8eA" },
    { username: "gA2eWbV5mL", password: "tN9cXjQ3sP" },
    { username: "kY7dZhR1fS", password: "vJ6eMgA4wQ" },
    { username: "nP4cTkX8bL", password: "qW3eVdS5hR" },
    { username: "xS9gMnA2kJ", password: "bY6cRfQ7tZ" },
    { username: "hW1eTjV5nP", password: "mL8dXgK3sA" },
    { username: "vR6cZbQ4fJ", password: "wA2eNhS9kY" },
    { username: "dL3gWkX7mS", password: "tP5cYjR1nQ" },
    { username: "fN8eTdA4hZ", password: "kJ6bMgV2wL" },
    { username: "gQ5cRnS9eP", password: "vW3dXhK7tA" },
    { username: "bY2eZfQ6mJ", password: "nR4gTkA8sL" },
    { username: "kA7dMhV1cS", password: "qL9eWjX3nP" },
    { username: "xP4bTgR5fW", password: "hS6cYnK2eZ" },
    { username: "mJ8eNdA3kQ", password: "vR1gXbS7wL" },
    { username: "sW5cZhQ9tP", password: "bA4eMfK6nY" },
    { username: "dR2gVkX7hJ", password: "wN8cTjS1eL" },
    { username: "fL6eMnA4sQ", password: "tY3dWgR9kZ" },
    { username: "gS9cRbV2nP", password: "hK5eXjQ7wA" },
    { username: "nQ1dZhK8fJ", password: "vW4cMgS6tL" },
    { username: "kY3eTdA5mR", password: "bP7gXnQ2sW" },
    { username: "xA6cWfV9hL", password: "qJ1eRkS4nZ" },
    { username: "vP8dMgQ3tK", password: "mS5cYhA7wR" },
    { username: "hN2eZbX6fJ", password: "tL4gWnK9eQ" },
    { username: "dW7cTkR1sA", password: "nY3eMjV5hP" },
    { username: "fJ4gNdS8kL", password: "wQ6cXbR2eZ" },
    { username: "gR9eMhA5nW", password: "vK2dYfS7tQ" },
    { username: "bS3cZgQ6hJ", password: "kA8eWnR4mL" },
    { username: "mL1dTkX9fP", password: "qR5cVjS3eY" },
    { username: "xN7eWdA2sK", password: "hP4gMbQ8nZ" },
    { username: "vQ6cYhR3tJ", password: "wA9eXfK1gL" },
    { username: "nS4dZgV7mW", password: "bR2cTjA5kP" },
];

// Strona, na którą przekieruje po poprawnym logowaniu
const REDIRECT_PAGE = "gen.html";

// Maksymalna ilość prób logowania przed tymczasową blokadą
const MAX_ATTEMPTS = 5;
const LOCKOUT_DURATION_MS = 30000; // 30 sekund blokady

// =========================================================
//              LOGIKA AUTORYZACJI
// =========================================================

(function() {
    const loginForm = document.getElementById('loginForm');
    const usernameInput = document.getElementById('username');
    const passwordInput = document.getElementById('password');
    const loginButton = document.getElementById('loginButton');
    const statusMessage = document.getElementById('statusMessage');
    const loginContainer = document.getElementById('loginContainer');
    const togglePassword = document.getElementById('togglePassword');
    const eyeIcon = document.getElementById('eyeIcon');

    let failedAttempts = 0;
    let isLockedOut = false;

    // --- Toggle password visibility ---
    if (togglePassword) {
        togglePassword.addEventListener('click', function() {
            const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
            passwordInput.setAttribute('type', type);
            
            // Change icon
            if (type === 'text') {
                eyeIcon.innerHTML = '<path d="M12 7c2.76 0 5 2.24 5 5 0 .65-.13 1.26-.36 1.83l2.92 2.92c1.51-1.26 2.7-2.89 3.43-4.75-1.73-4.39-6-7.5-11-7.5-1.4 0-2.74.25-3.98.7l2.16 2.16C10.74 7.13 11.35 7 12 7zM2 4.27l2.28 2.28.46.46C3.08 8.3 1.78 10.02 1 12c1.73 4.39 6 7.5 11 7.5 1.55 0 3.03-.3 4.38-.84l.42.42L19.73 22 21 20.73 3.27 3 2 4.27zM7.53 9.8l1.55 1.55c-.05.21-.08.43-.08.65 0 1.66 1.34 3 3 3 .22 0 .44-.03.65-.08l1.55 1.55c-.67.33-1.41.53-2.2.53-2.76 0-5-2.24-5-5 0-.79.2-1.53.53-2.2zm4.31-.78l3.15 3.15.02-.16c0-1.66-1.34-3-3-3l-.17.01z"/>';
            } else {
                eyeIcon.innerHTML = '<path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z"/>';
            }
        });
    }

    // --- Form submission ---
    loginForm.addEventListener('submit', function(event) {
        event.preventDefault();

        // Check if locked out
        if (isLockedOut) {
            return;
        }

        const enteredUsername = usernameInput.value.trim();
        const enteredPassword = passwordInput.value;

        // Validate empty fields
        if (!enteredUsername || !enteredPassword) {
            showError('Wypełnij wszystkie pola!');
            shakeContainer();
            return;
        }

        // Check credentials
        const isValid = VALID_CREDENTIALS.some(function(cred) {
            return cred.username === enteredUsername && cred.password === enteredPassword;
        });

        if (isValid) {
            // --- SUCCESS ---
            failedAttempts = 0;
            showSuccess('Logowanie pomyślne! Przekierowuję... ✅');
            loginButton.disabled = true;
            usernameInput.disabled = true;
            passwordInput.disabled = true;

            // Store session (simple approach)
            sessionStorage.setItem('nobywatel_auth', 'true');
            sessionStorage.setItem('nobywatel_user', enteredUsername);

            // Redirect after short delay
            setTimeout(function() {
                window.location.href = REDIRECT_PAGE;
            }, 1200);

        } else {
            // --- FAILURE ---
            failedAttempts++;

            if (failedAttempts >= MAX_ATTEMPTS) {
                // Lockout
                isLockedOut = true;
                loginButton.disabled = true;

                let secondsLeft = LOCKOUT_DURATION_MS / 1000;
                showError(`Zbyt wiele prób! Odczekaj ${secondsLeft} sekund...`);
                shakeContainer();

                const countdownInterval = setInterval(function() {
                    secondsLeft--;
                    if (secondsLeft > 0) {
                        showError(`Zbyt wiele prób! Odczekaj ${secondsLeft} sekund...`);
                    } else {
                        clearInterval(countdownInterval);
                        isLockedOut = false;
                        failedAttempts = 0;
                        loginButton.disabled = false;
                        showError('Blokada zakończona. Spróbuj ponownie.');
                    }
                }, 1000);

            } else {
                const remaining = MAX_ATTEMPTS - failedAttempts;
                showError(`Nieprawidłowa nazwa użytkownika lub hasło! (Pozostało prób: ${remaining})`);
                shakeContainer();
            }

            // Clear password field
            passwordInput.value = '';
            passwordInput.focus();
        }
    });

    // --- Helper functions ---
    function showError(message) {
        statusMessage.textContent = message;
        statusMessage.className = 'status-message error';
    }

    function showSuccess(message) {
        statusMessage.textContent = message;
        statusMessage.className = 'status-message success';
    }

    function shakeContainer() {
        loginContainer.classList.remove('shake');
        // Trigger reflow to restart animation
        void loginContainer.offsetWidth;
        loginContainer.classList.add('shake');
    }

    // --- Enter key support (already handled by form submit) ---
    // Additional: focus password on Enter in username field
    usernameInput.addEventListener('keydown', function(e) {
        if (e.key === 'Enter') {
            e.preventDefault();
            passwordInput.focus();
        }
    });

})();