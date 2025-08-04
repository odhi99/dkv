document.addEventListener("DOMContentLoaded", function () {
  // Mobile Navigation
  const hamburger = document.querySelector(".hamburger");
  const navLinks = document.querySelector("nav ul");

  hamburger.addEventListener("click", function () {
    this.classList.toggle("active");
    navLinks.classList.toggle("active");
  });

  // Smooth Scrolling for Navigation Links
  document.querySelectorAll("nav a").forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();

      const targetId = this.getAttribute("href");
      const targetElement = document.querySelector(targetId);

      window.scrollTo({
        top: targetElement.offsetTop - 80,
        behavior: "smooth",
      });

      // Close mobile menu if open
      hamburger.classList.remove("active");
      navLinks.classList.remove("active");

      // Update active nav link
      document.querySelectorAll("nav a").forEach((link) => {
        link.classList.remove("active");
      });
      this.classList.add("active");
    });
  });

  // Update active nav link on scroll
  window.addEventListener("scroll", function () {
    const scrollPosition = window.scrollY;

    document.querySelectorAll("section").forEach((section) => {
      const sectionTop = section.offsetTop - 100;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute("id");

      if (
        scrollPosition >= sectionTop &&
        scrollPosition < sectionTop + sectionHeight
      ) {
        document.querySelectorAll("nav a").forEach((link) => {
          link.classList.remove("active");
          if (link.getAttribute("href") === `#${sectionId}`) {
            link.classList.add("active");
          }
        });
      }
    });
  });

  // Program Tabs
  const tabButtons = document.querySelectorAll(".tab-button");
  const tabContents = document.querySelectorAll(".tab-content");

  tabButtons.forEach((button) => {
    button.addEventListener("click", function () {
      const tabId = this.getAttribute("data-tab");

      // Update active tab button
      tabButtons.forEach((btn) => btn.classList.remove("active"));
      this.classList.add("active");

      // Show corresponding tab content
      tabContents.forEach((content) => {
        content.classList.remove("active");
        if (content.id === tabId) {
          content.classList.add("active");
        }
      });
    });
  });

  // Gallery Filter
  const filterButtons = document.querySelectorAll(".filter-button");
  const galleryItems = document.querySelectorAll(".gallery-item");

  filterButtons.forEach((button) => {
    button.addEventListener("click", function () {
      const filterValue = this.getAttribute("data-filter");

      // Update active filter button
      filterButtons.forEach((btn) => btn.classList.remove("active"));
      this.classList.add("active");

      // Filter gallery items
      galleryItems.forEach((item) => {
        if (
          filterValue === "all" ||
          item.getAttribute("data-category") === filterValue
        ) {
          item.style.display = "block";
        } else {
          item.style.display = "none";
        }
      });
    });
  });

  // Gallery Modal
  const modal = document.querySelector(".modal");
  const modalImg = document.getElementById("modal-image");
  const modalCaption = document.querySelector(".modal-caption");
  const closeModal = document.querySelector(".close-modal");

  galleryItems.forEach((item) => {
    item.addEventListener("click", function () {
      const imgSrc = this.querySelector("img").src;
      const caption =
        this.querySelector("h3").textContent +
        " - " +
        this.querySelector("p").textContent;

      modal.style.display = "block";
      modalImg.src = imgSrc;
      modalCaption.textContent = caption;
    });
  });

  closeModal.addEventListener("click", function () {
    modal.style.display = "none";
  });

  window.addEventListener("click", function (e) {
    if (e.target === modal) {
      modal.style.display = "none";
    }
  });

  // Testimonial Slider
  let currentSlide = 0;
  const slides = document.querySelectorAll(".testimonial-slide");
  const dots = document.querySelectorAll(".dot");

  function showSlide(n) {
    slides.forEach((slide) => slide.classList.remove("active"));
    dots.forEach((dot) => dot.classList.remove("active"));

    currentSlide = (n + slides.length) % slides.length;
    slides[currentSlide].classList.add("active");
    dots[currentSlide].classList.add("active");
  }

  document.querySelector(".prev").addEventListener("click", function () {
    showSlide(currentSlide - 1);
  });

  document.querySelector(".next").addEventListener("click", function () {
    showSlide(currentSlide + 1);
  });

  dots.forEach((dot, index) => {
    dot.addEventListener("click", function () {
      showSlide(index);
    });
  });

  // Auto slide change every 5 seconds
  setInterval(() => {
    showSlide(currentSlide + 1);
  }, 5000);

  // Animate Stats Counter
  const statNumbers = document.querySelectorAll(".stat-number");

  function animateStats() {
    statNumbers.forEach((stat) => {
      const target = parseInt(stat.getAttribute("data-count"));
      const suffix = stat.textContent.includes("%") ? "%" : "";
      let count = 0;
      const duration = 2000; // 2 seconds
      const increment = target / (duration / 16); // 60fps

      const updateCount = () => {
        count += increment;
        if (count < target) {
          stat.textContent = Math.floor(count) + suffix;
          requestAnimationFrame(updateCount);
        } else {
          stat.textContent = target + suffix;
        }
      };

      updateCount();
    });
  }

  // Intersection Observer for animations
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          if (entry.target.classList.contains("stats")) {
            animateStats();
          }
          entry.target.classList.add("animated");
        }
      });
    },
    { threshold: 0.1 }
  );

  document.querySelectorAll(".stats, section").forEach((section) => {
    observer.observe(section);
  });

  // Form Submission
  const contactForm = document.getElementById("contactForm");

  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();

    // Get form values
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const subject = document.getElementById("subject").value;
    const message = document.getElementById("message").value;

    // Here you would typically send the form data to a server
    console.log("Form submitted:", { name, email, subject, message });

    // Show success message
    alert(
      "Terima kasih! Pesan Anda telah terkirim. Kami akan segera menghubungi Anda."
    );

    // Reset form
    contactForm.reset();
  });
});

document.addEventListener("DOMContentLoaded", function () {
  // ... kode sebelumnya ...

  // Typed.js initialization
  const typed = new Typed("#typed", {
    strings: [
      "Desain Komunikasi Visual",
      "DKV",
      "Graphic Design",
      "Multimedia",
    ],
    typeSpeed: 50,
    backSpeed: 30,
    loop: true,
    showCursor: true,
    cursorChar: "|",
    smartBackspace: true,
  });
});

// Chatbot Functionality
let chatbotOpen = false;

// Knowledge base untuk DKV
const dkvKnowledgeBase = {
  "mata pelajaran": {
    keywords: ["mata pelajaran", "pelajaran", "materi", "kurikulum", "belajar"],
    response:
      "📚 Mata pelajaran di jurusan DKV meliputi:\n\n• Dasar Desain Grafis\n• Fotografi\n• Ilustrasi Digital\n• UI/UX Design\n• Motion Graphics\n• Typography\n• Adobe Creative Suite (Photoshop, Illustrator, After Effects)\n• Web Design\n• Branding & Identity\n• Print Design\n\nSemua mata pelajaran dirancang sesuai kebutuhan industri kreatif! 🎨",
  },
  pendaftaran: {
    keywords: ["daftar", "pendaftaran", "masuk", "syarat", "cara mendaftar"],
    response:
      "📝 Cara pendaftaran di jurusan DKV SMKN 1 Bintuni:\n\n1. Mengisi formulir pendaftaran online\n2. Melengkapi dokumen:\n   - Ijazah SMP/sederajat\n   - Kartu Keluarga\n   - Akta Kelahiran\n   - Pas foto 3x4 (3 lembar)\n\n3. Mengikuti tes minat dan bakat\n4. Interview singkat\n\nPendaftaran dibuka setiap tahun ajaran baru. Hubungi kami untuk info lebih detail! 📞",
  },
  "prospek kerja": {
    keywords: ["kerja", "karir", "prospek", "lulusan", "profesi", "pekerjaan"],
    response:
      "💼 Prospek kerja lulusan DKV sangat luas:\n\n🎨 **Bidang Kreatif:**\n• Graphic Designer\n• UI/UX Designer\n• Web Designer\n• Illustrator\n• Photographer\n• Video Editor\n• Motion Graphic Artist\n\n🏢 **Tempat Kerja:**\n• Advertising Agency\n• Digital Agency\n• Startup Technology\n• Media & Publishing\n• E-commerce\n• Freelancer\n\nIndustri kreatif berkembang pesat dan selalu membutuhkan talenta DKV! 🚀",
  },
  fasilitas: {
    keywords: ["fasilitas", "lab", "studio", "peralatan", "komputer"],
    response:
      "🏢 Fasilitas jurusan DKV SMKN 1 Bintuni:\n\n💻 **Lab Komputer:**\n• 30 unit PC dengan software Adobe Creative Suite\n• Internet high-speed\n• LCD Projector\n\n📸 **Studio Fotografi:**\n• Lighting equipment profesional\n• Background & props\n• Kamera DSLR\n\n🎬 **Studio Video:**\n• Green screen\n• Video editing suite\n• Audio recording\n\n📚 **Perpustakaan Desain:**\n• Buku-buku desain terkini\n• Majalah kreatif internasional\n\nSemua fasilitas selalu diupdate mengikuti perkembangan teknologi! ✨",
  },
  guru: {
    keywords: ["guru", "pengajar", "dosen", "instruktur", "mentor"],
    response:
      "👨‍🏫 Tim pengajar DKV SMKN 1 Bintuni:\n\n🎓 **Aries, S.Kom**\n• Ketua Program Studi\n• Informatics Engineering\n\n💻 **Kristian Yodi Keupung, S.Kom**\n• Fullstack Web Developer\n• Software Engineer at Sintak's Team\n\n🎨 **Jefri Sattu, S.Kom**\n• Guru Multimedia & Desain Grafis\n\n🎬 **Silianti Siramping, S.Kom**\n• Guru Motion Graphics\n\nSemua guru berpengalaman praktis di industri kreatif! 👥",
  },
  kontak: {
    keywords: ["kontak", "telepon", "alamat", "lokasi", "hubungi"],
    response:
      "📞 Informasi Kontak SMKN 1 Bintuni:\n\n📍 **Alamat:**\nJl. Kreativitas No. 123\nKota Bandung, Jawa Barat\n\n☎️ **Telepon:**\n(022) 1234567\n\n📧 **Email:**\ndkv@smkcreative.sch.id\n\n🌐 **Social Media:**\n• Instagram: @dkv_smkn1bintuni\n• Facebook: DKV SMKN 1 Bintuni\n• YouTube: DKV Channel\n\nKami siap membantu Anda! 😊",
  },
};

function toggleChatbot() {
  const widget = document.getElementById("chatbot-widget");
  const toggle = document.querySelector(".chatbot-toggle");

  chatbotOpen = !chatbotOpen;

  if (chatbotOpen) {
    widget.classList.add("active");
    toggle.style.display = "none";
    // Hide notification dot
    document.querySelector(".notification-dot").style.display = "none";
  } else {
    widget.classList.remove("active");
    toggle.style.display = "flex";
  }
}

function sendMessage() {
  const input = document.getElementById("chatbot-input");
  const message = input.value.trim();

  if (message === "") return;

  // Add user message
  addMessage(message, "user");
  input.value = "";

  // Show typing indicator
  showTypingIndicator();

  // Get bot response
  setTimeout(() => {
    hideTypingIndicator();
    const response = getBotResponse(message);
    addMessage(response, "bot");
  }, 1000 + Math.random() * 1000);
}

function sendQuickQuestion(question) {
  // Hide quick questions after first use
  const quickQuestions = document.querySelector(".quick-questions");
  quickQuestions.style.display = "none";

  // Send the question
  addMessage(question, "user");

  // Show typing indicator
  showTypingIndicator();

  // Get bot response
  setTimeout(() => {
    hideTypingIndicator();
    const response = getBotResponse(question);
    addMessage(response, "bot");
  }, 1000 + Math.random() * 1000);
}

function addMessage(message, sender) {
  const messagesContainer = document.getElementById("chatbot-messages");
  const messageDiv = document.createElement("div");
  messageDiv.className = `message ${sender}-message`;

  const avatar = document.createElement("div");
  avatar.className = "message-avatar";
  avatar.innerHTML =
    sender === "bot"
      ? '<i class="fas fa-robot"></i>'
      : '<i class="fas fa-user"></i>';

  const content = document.createElement("div");
  content.className = "message-content";

  const text = document.createElement("p");
  text.innerHTML = message.replace(/\n/g, "<br>");

  const time = document.createElement("span");
  time.className = "message-time";
  time.textContent = new Date().toLocaleTimeString("id-ID", {
    hour: "2-digit",
    minute: "2-digit",
  });

  content.appendChild(text);
  content.appendChild(time);
  messageDiv.appendChild(avatar);
  messageDiv.appendChild(content);

  messagesContainer.appendChild(messageDiv);
  messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

function getBotResponse(userMessage) {
  const message = userMessage.toLowerCase();

  // Check knowledge base
  for (const [category, data] of Object.entries(dkvKnowledgeBase)) {
    for (const keyword of data.keywords) {
      if (message.includes(keyword)) {
        return data.response;
      }
    }
  }

  // Default responses for common greetings
  if (
    message.includes("halo") ||
    message.includes("hai") ||
    message.includes("hello")
  ) {
    return "Halo! 👋 Selamat datang di DKV SMKN 1 Bintuni. Saya siap membantu menjawab pertanyaan tentang jurusan DKV. Apa yang ingin Anda ketahui?";
  }

  if (message.includes("terima kasih") || message.includes("thanks")) {
    return "Sama-sama! 😊 Senang bisa membantu. Jika ada pertanyaan lain tentang jurusan DKV, jangan ragu untuk bertanya ya!";
  }

  if (message.includes("selamat tinggal") || message.includes("bye")) {
    return "Selamat tinggal! 👋 Terima kasih sudah bertanya. Jangan lupa kunjungi kami di SMKN 1 Bintuni untuk info lebih lanjut. Sampai jumpa! 😊";
  }

  // Default response
  return "Maaf, saya belum paham pertanyaan Anda. 😅 Coba tanyakan tentang:\n\n• Mata pelajaran DKV\n• Cara pendaftaran\n• Prospek kerja\n• Fasilitas sekolah\n• Info guru\n• Kontak sekolah\n\nAtau ketik pertanyaan yang lebih spesifik ya! 🤔";
}

function showTypingIndicator() {
  const messagesContainer = document.getElementById("chatbot-messages");
  const typingDiv = document.createElement("div");
  typingDiv.className = "message bot-message";
  typingDiv.id = "typing-indicator";

  const avatar = document.createElement("div");
  avatar.className = "message-avatar";
  avatar.innerHTML = '<i class="fas fa-robot"></i>';

  const content = document.createElement("div");
  content.className = "typing-indicator";
  content.innerHTML =
    '<div class="typing-dot"></div><div class="typing-dot"></div><div class="typing-dot"></div>';

  typingDiv.appendChild(avatar);
  typingDiv.appendChild(content);
  messagesContainer.appendChild(typingDiv);
  messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

function hideTypingIndicator() {
  const typingIndicator = document.getElementById("typing-indicator");
  if (typingIndicator) {
    typingIndicator.remove();
  }
}

function handleEnter(event) {
  if (event.key === "Enter") {
    sendMessage();
  }
}

// Show notification dot on page load
setTimeout(() => {
  const notificationDot = document.querySelector(".notification-dot");
  if (notificationDot && !chatbotOpen) {
    notificationDot.style.display = "block";
  }
}, 3000);
