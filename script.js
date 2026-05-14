const reveals = document.querySelectorAll('.reveal');

function revealSections(){

    reveals.forEach(section => {

        const windowHeight = window.innerHeight;
        const revealTop = section.getBoundingClientRect().top;
        const revealPoint = 120;

        if(revealTop < windowHeight - revealPoint){
            section.classList.add('active');
        }

    });

}

window.addEventListener('scroll', revealSections);

revealSections();

document.querySelectorAll('.skill-card, .project-card').forEach(card => {

    card.addEventListener('mousemove', () => {

        card.style.transform = 'translateY(-10px) scale(1.03)';

    });

    card.addEventListener('mouseleave', () => {

        card.style.transform = 'translateY(0px) scale(1)';

    });

});

const navbarLinks = document.querySelectorAll('.nav-links a');

navbarLinks.forEach(link => {

    link.addEventListener('mouseenter', () => {

        link.style.transform = 'translateY(-2px)';

    });

    link.addEventListener('mouseleave', () => {

        link.style.transform = 'translateY(0px)';

    });

});
