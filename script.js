/* ---------- Light / Dark mode ---------- */
(function () {
    var root = document.documentElement;

    function currentTheme() {
        return root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    }

    function updateIcon() {
        var btn = document.getElementById('themeToggle');
        if (!btn) return;
        var dark = currentTheme() === 'dark';
        btn.innerHTML = dark ? '<i class="fa-solid fa-sun"></i>' : '<i class="fa-solid fa-moon"></i>';
        btn.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
        btn.setAttribute('title', dark ? 'Light mode' : 'Dark mode');
    }

    document.addEventListener('DOMContentLoaded', function () {
        updateIcon();
        var btn = document.getElementById('themeToggle');
        if (!btn) return;
        btn.addEventListener('click', function () {
            var next = currentTheme() === 'dark' ? 'light' : 'dark';
            root.setAttribute('data-theme', next);
            try { localStorage.setItem('balaji-theme', next); } catch (e) {}
            updateIcon();
        });
    });
})();

/* ---------- Form validation ("details missing") ---------- */
(function () {
    var emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    function setError(group, input, message) {
        group.classList.add('has-error');
        input.classList.add('invalid');
        group.querySelector('.error-text').textContent = message;
    }

    function clearError(group, input) {
        group.classList.remove('has-error');
        input.classList.remove('invalid');
    }

    document.addEventListener('DOMContentLoaded', function () {
        var forms = document.querySelectorAll('form[data-validate]');

        forms.forEach(function (form) {
            var alertBox = form.querySelector('.form-alert');

            form.querySelectorAll('.form-group').forEach(function (group) {
                var input = group.querySelector('.form-control');
                if (!input) return;
                input.addEventListener('input', function () { clearError(group, input); });
            });

            form.addEventListener('submit', function (event) {
                event.preventDefault();
                var missing = 0;
                var invalid = 0;

                form.querySelectorAll('.form-group').forEach(function (group) {
                    var input = group.querySelector('.form-control');
                    if (!input) return;
                    var label = input.getAttribute('data-label') || 'This field';
                    var value = input.value.trim();
                    clearError(group, input);

                    if (value === '') {
                        setError(group, input, label + ' is missing');
                        missing++;
                    } else if (input.type === 'email' && !emailRe.test(value)) {
                        setError(group, input, 'Enter a valid email address');
                        invalid++;
                    } else if (input.hasAttribute('data-minlength') && value.length < Number(input.getAttribute('data-minlength'))) {
                        setError(group, input, 'Password must be at least ' + input.getAttribute('data-minlength') + ' characters');
                        invalid++;
                    }
                });

                if (missing > 0) {
                    alertBox.className = 'form-alert error';
                    alertBox.textContent = 'Details missing. Please fill in all required fields.';
                    return;
                }
                if (invalid > 0) {
                    alertBox.className = 'form-alert error';
                    alertBox.textContent = 'Some details are not valid. Please check and try again.';
                    return;
                }

                alertBox.className = 'form-alert success';
                alertBox.textContent = form.getAttribute('data-success') || 'Submitted successfully.';
                form.reset();
            });
        });
    });
})();
