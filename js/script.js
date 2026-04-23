// Mobile Menu
const menuToggle = document.getElementById("menuToggle");
const navbar = document.getElementById("navbar");

if (menuToggle && navbar) {
  menuToggle.addEventListener("click", () => {
    navbar.classList.toggle("active");
  });

  document.querySelectorAll("#navbar a").forEach((link) => {
    link.addEventListener("click", () => {
      navbar.classList.remove("active");
    });
  });
}

const form = document.getElementById("enroll-form");
const loadingBox = document.querySelector(".waitings");
const popup = document.getElementById("successPopup");
const closePopup = document.getElementById("closePopup");
const okBtn = document.getElementById("okBtn");

// Popup Functions
function showPopup() {
  if (popup) popup.style.display = "flex";
}

function hidePopup() {
  if (popup) popup.style.display = "none";
}

if (closePopup) closePopup.addEventListener("click", hidePopup);
if (okBtn) okBtn.addEventListener("click", hidePopup);

window.addEventListener("click", (e) => {
  if (e.target === popup) hidePopup();
});

// Form Submit
if (form) {
  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const formData = new FormData(form);
    const params = new URLSearchParams();

    formData.forEach((value, key) => {
      params.append(key, value);
    });

    try {
      if (loadingBox) loadingBox.style.display = "flex";

      const response = await fetch("https://8limbsyogaschool.com/enrollMail", {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: params.toString(),
      });

      await response.text();

     if (typeof gtag === "function") {
       gtag("event", "sign_up");
    }

      form.reset();
      showPopup();

    } catch (error) {
      console.error(error);
      alert("Something went wrong!");
    } finally {
      if (loadingBox) loadingBox.style.display = "none";
    }
  });
}

//form validation
 const validations = [
    {
      id: 'name',
      errId: 'name-error',
      check: v => !v.trim() ? 'Name is required.' :
                  v.trim().length < 3 ? 'Name must be at least 3 characters.' : ''
    },
    {
      id: 'email',
      errId: 'email-error',
      check: v => !v.trim() ? 'Email is required.' :
                  !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? 'Enter a valid email address.' : ''
    },
    {
      id: 'Whatsapp',
      errId: 'phone-error',
      check: v => !v.trim() ? 'Phone number is required.' :
                  !/^[0-9]{10}$/.test(v) ? 'Enter a valid 10-digit number.' : ''
    },
    { id: 'floatingSelectGrid', errId: 'gender-error',      check: v => !v ? 'Please select your gender.' : '' },
    { id: 'enroll_course',      errId: 'course-error',      check: v => !v ? 'Please select a course.' : '' },
    { id: 'enroll_month',       errId: 'month-error',       check: v => !v ? 'Please select a month.' : '' },
    { id: 'enroll_accommodation', errId: 'accommodation-error', check: v => !v ? 'Please choose a room type.' : '' }
  ];

  document.getElementById('enroll-form').addEventListener('submit', function (e) {
    e.preventDefault();
    let isValid = true;

    validations.forEach(({ id, errId, check }) => {
      const field = document.getElementById(id);
      const errEl = document.getElementById(errId);
      const msg = check(field.value);

      if (msg) {
        errEl.textContent = msg;
        field.classList.add('input-error');
        isValid = false;
      } else {
        errEl.textContent = '';
        field.classList.remove('input-error');
      }
    });

    // Clear error on input/change
    validations.forEach(({ id, errId, check }) => {
      document.getElementById(id).addEventListener('input', function () {
        const msg = check(this.value);
        document.getElementById(errId).textContent = msg;
        this.classList.toggle('input-error', !!msg);
      });
    });

    if (isValid) {
      // ✅ Submit your form here
      this.submit();
    }
  });