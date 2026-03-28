// Prevent browser from restoring scroll position on reload
if ('scrollRestoration' in history) {
    history.scrollRestoration = 'manual';
}
window.addEventListener('beforeunload', () => { window.scrollTo(0, 0); });
window.addEventListener('load', () => { setTimeout(() => window.scrollTo(0, 0), 0); });

gsap.from(".name h1", {
    duration: 1,
    delay: 0.5,
    y: -100,
    opacity: 0,
    rotate: -7,
    ease: "bounce.out",
    stagger: -0.2
})

gsap.from(".left p", {
    duration: 0.5,
    x: -100,
    opacity: 0,
    ease: "power2.out",
    stagger: 0.2
})

gsap.from("nav ul li", {
    duration: 5,
    y: -100,
    opacity: 0,
    ease: "elastic.out(1, 0.3)",
    stagger: 0.2
})

gsap.from("nav h2", {
    duration: 1,
    x: 600,
    opacity: 0,
    ease: "bounce.out",
    stagger: 0.2
})

gsap.from(".btn-anim-1", {
    duration: 0.5,
    delay: 1,
    y: 100,
    opacity: 0,
    stagger: 0.2
})

gsap.from(".right img", {
    duration: 0.5,
    x: 200,
    opacity: 0,
    ease: "power2.out",
})

gsap.to(".h-scroll-text-container", {
    transform: "translateX(-100%)",
    scrollTrigger: {
        trigger: ".h-scroll-text-container",
        start: "top 33%",
        end: "top -600%",
        scrub: 3,
        pin: true
    }
})

// heading containers
gsap.utils.toArray(".heading-container").forEach(el => {
    gsap.to(el, {
        transform: "scale(1)",
        scrollTrigger: {
            trigger: el,
            start: "top 50%",
            end: "top -100%",
            scrub: 1,
            pin: true
        }
    });
});

gsap.to(".about-content ul", {
    transform: "translateX(0px)",
    scrollTrigger: {
        trigger: ".about-content ul",
        start: "top 100%",
        end: "top 0%",
        scrub: 1,
    }
})

gsap.from(".about-content p", {
    y: 100,
    opacity: 0,
    ease: "power2.out",
    stagger: 0.2,
    scrollTrigger: {
        trigger: ".about-content p",
        start: "top 100%",
        end: "top 50%",
        scrub: 2,
    }
})

gsap.utils.toArray(".btn-anim-2").forEach(el => {
    gsap.from(el, {
        transform: "scale(0)",
        ease: "power2.out",
        scrollTrigger: {
            trigger: el,
            start: "top 100%",
            end: "top 60%",
            scrub: 2,
        }
    })
});

gsap.utils.toArray(".sub-heading").forEach(el => {
    gsap.from(el, {
        duration: 0.5,
        transform: "scale(0)",
        opacity: 0,
        ease: "power2.out",
        scrollTrigger: {
            trigger: el,
            start: "top 90%",
            end: "top 50%",
            scrub: 2,
        }
    });
});

gsap.utils.toArray(".skills-list-odd").forEach(el => {
    gsap.from(el, {
        x: 200,
        ease: "power2.out",
        scrollTrigger: {
            trigger: el,
            start: "top 100%",
            end: "top 0%",
            scrub: 3,
        }
    });
});

gsap.utils.toArray(".skills-list-even").forEach(el => {
    gsap.from(el, {
        x: -200,
        ease: "power2.out",
        scrollTrigger: {
            trigger: el,
            start: "top 100%",
            end: "top 0%",
            scrub: 3,
        }
    });
});

gsap.from(".projects > p", {
    duration: 0.5,
    y: 100,
    opacity: 0,
    ease: "power2.out",
    stagger: 0.2,
    scrollTrigger: {
        trigger: ".projects p",
        start: "top 100%",
        end: "top 50%",
        scrub: 2
    }
})

gsap.from(".projects .project-card", {
    y: 100,
    opacity: 0,
    ease: "power2.out",
    stagger: 0.2,
    scrollTrigger: {
        trigger: ".projects .project-card",
        start: "top 100%",
        end: "top 50%",
        scrub: 2
    }
})

gsap.from(".social-media", {
    duration: 0.5,
    y: 100,
    opacity: 0,
    ease: "power2.out",
    stagger: 0.2,
    scrollTrigger: {
        trigger: ".social-media",
        start: "top 100%",
        end: "top 50%",
        scrub: 2
    }
})

gsap.from(".contact-form", {
    duration: 0.5,
    y: 100,
    opacity: 0,
    ease: "power2.out",
    stagger: 0.2,
    scrollTrigger: {
        trigger: ".contact-form",
        start: "top 100%",
        end: "top 50%",
        scrub: 2
    }
})

// Contact Form Handler
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const formData = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            subject: document.getElementById('subject').value,
            message: document.getElementById('message').value
        };
        
        console.log('Form submitted:', formData);
        alert('Thank you for your message! I will get back to you soon.');
        contactForm.reset();
    });
}
