


const pic = document.querySelectorAll('.pic')

window.addEventListener("scroll", function () {


    const triggerBottom = window.innerHeight / 5 * 4
    pic.forEach(pic => {

        const pictop = pic.getBoundingClientRect().top
        if (pictop < triggerBottom) {

            pic.classList.add('show')
        } else {
            pic.classList.remove('show')
        }

    })


})


function sendemail() {
    Email.send({
        Host: "smtp.elasticemail.com",
        Username: "sabbibahamed2003@gmail.com",
        Password: "Haruto@sabbib1234#",
        To: 'sabbibahamed2003@gmail.com',
        From: document.getElementById("email").value,
        Subject: "This is the subject",
        Body: document.getElementById("text").value
    }).then(
        message => alert(message)
    );
}





