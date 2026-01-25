// === GESTION DU FORMULAIRE DE CONNEXION ===

document.addEventListener('DOMContentLoaded', function() {
  const form = document.getElementById('login-form');
  const studentIdInput = document.getElementById('student-id');
  const passwordInput = document.getElementById('password');
  const studentIdError = document.getElementById('student-id-error');
  const passwordError = document.getElementById('password-error');
  const messageDiv = document.getElementById('login-message');
  const rememberCheckbox = document.getElementById('remember-me');

  // Données d'utilisateur fictives pour la démonstration
  const users = [
    {
      id: 'ETU001',
      password: 'password123',
      name: 'Jean Dupont',
      email: 'jean.dupont@example.com'
    },
    {
      id: 'ETU002', 
      password: 'student2025',
      name: 'Marie Martin',
      email: 'marie.martin@example.com'
    },
    {
      id: 'ETU003',
      password: 'tutorat2025',
      name: 'Pierre Tremblay',
      email: 'pierre.tremblay@example.com'
    }
  ];

  // Vérification de la connexion automatique
  checkAutoLogin();

  form.addEventListener('submit', function(e) {
    e.preventDefault();
    resetErrors();
    
    const studentId = studentIdInput.value.trim();
    const password = passwordInput.value;
    const rememberMe = rememberCheckbox.checked;

    // Validation du formulaire
    let isValid = true;

    if (!studentId) {
      studentIdError.textContent = 'Veuillez entrer votre numéro d\'étudiant.';
      isValid = false;
    } else if (!validateStudentId(studentId)) {
      studentIdError.textContent = 'Format de numéro d\'étudiant invalide. Utilisez ETU suivi de 3 chiffres (ex: ETU001).';
      isValid = false;
    }

    if (!password) {
      passwordError.textContent = 'Veuillez entrer votre mot de passe.';
      isValid = false;
    }

    if (!isValid) {
      return;
    }

    // Tentative de connexion
    const user = authenticateUser(studentId, password);
    
    if (user) {
      showMessage('Connexion réussie ! Redirection...', 'success');
      
      // Stockage des informations de session
      const sessionData = {
        userId: user.id,
        userName: user.name,
        userEmail: user.email,
        loginTime: new Date().toISOString()
      };

      if (rememberMe) {
        localStorage.setItem('tutoQuebec_session', JSON.stringify(sessionData));
      } else {
        sessionStorage.setItem('tutoQuebec_session', JSON.stringify(sessionData));
      }

      // Redirection vers l'espace étudiant après 1.5 secondes
      setTimeout(() => {
        window.location.href = 'student-dashboard.html';
      }, 1500);
    } else {
      showMessage('Numéro d\'étudiant ou mot de passe incorrect.', 'error');
    }
  });

  // Validation en temps réel
  studentIdInput.addEventListener('input', function() {
    if (studentIdInput.value.trim() && !validateStudentId(studentIdInput.value.trim())) {
      studentIdError.textContent = 'Format de numéro d\'étudiant invalide.';
    } else {
      studentIdError.textContent = '';
    }
  });

  passwordInput.addEventListener('input', function() {
    if (passwordInput.value && passwordInput.value.length < 3) {
      passwordError.textContent = 'Le mot de passe doit contenir au moins 3 caractères.';
    } else {
      passwordError.textContent = '';
    }
  });

  // Fonctions utilitaires
  function validateStudentId(id) {
    // Format: ETU suivi de 3 chiffres
    const regex = /^ETU\d{3}$/i;
    return regex.test(id);
  }

  function authenticateUser(id, password) {
    return users.find(user => 
      user.id.toLowerCase() === id.toLowerCase() && user.password === password
    );
  }

  function showMessage(text, type) {
    messageDiv.textContent = text;
    messageDiv.className = type;
  }

  function resetErrors() {
    studentIdError.textContent = '';
    passwordError.textContent = '';
    messageDiv.textContent = '';
    messageDiv.className = '';
  }

  function checkAutoLogin() {
    const savedSession = localStorage.getItem('tutoQuebec_session') || 
                        sessionStorage.getItem('tutoQuebec_session');
    
    if (savedSession) {
      try {
        const sessionData = JSON.parse(savedSession);
        // Rediriger directement vers le tableau de bord si une session est active
        window.location.href = 'student-dashboard.html';
      } catch (e) {
        console.log('Session invalide, connexion requise.');
      }
    }
  }
});

