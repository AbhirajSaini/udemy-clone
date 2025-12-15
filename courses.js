








// -----------course------





var courses = {
    dataScience: ["ChatGPT Masterclass", "Data Science Basics", "Python Programming", "Machine Learning", "Deep Learning", "AI & Prompt Engineering"],
    itCertifications: ["AWS Certified Solutions Architect", "CompTIA Security+", "Cisco CCNA", "Microsoft Azure Fundamentals"],
    leadership: ["Effective Leadership", "Team Management", "Conflict Resolution"],
    webDevelopment: ["HTML & CSS", "JavaScript", "React", "Node.js"],
    communication: ["Public Speaking", "Business Communication", "Negotiation Skills"],
    businessAnalytics: ["Data Analysis with Excel", "Business Intelligence", "Data Visualization"]
};

document.addEventListener("DOMContentLoaded", function () {
    const categoryButtons = document.querySelectorAll(".category-btn");
    categoryButtons.forEach(button => {
        button.addEventListener("click", function () {
            loadCourses(this.dataset.category);
        });
    });

    // Load courses for "dataScience" and show default course
    loadCourses("dataScience");
    loadCourseDetails("ChatGPT Masterclass"); // Default course
});

function loadCourses(category) {
    const courseContainer = document.getElementById("courseContainer");
    courseContainer.innerHTML = ""; 

    if (courses[category]) {
        courses[category].forEach(courseName => {
            const courseElement = document.createElement("div");
            courseElement.className = "flex-shrink-0 bg-gray-100 rounded-lg px-4 py-2 text-center cursor-pointer font-bold hover:bg-gray-300";
            courseElement.innerText = courseName;

            courseElement.addEventListener("click", function () {
                loadCourseDetails(courseName);
            });

            courseContainer.appendChild(courseElement);
        });
    }
}

function loadCourseDetails(course) {
    const courseDetailsSlider = document.getElementById("courseDetailsSlider");
    courseDetailsSlider.innerHTML = ""; 

    let dummyImages = [
        "https://source.unsplash.com/300x200/?technology",
        "https://source.unsplash.com/300x200/?learning",
        "https://source.unsplash.com/300x200/?coding",
        "https://source.unsplash.com/300x200/?education",
        "https://source.unsplash.com/300x200/?development"
    ];

    for (let i = 0; i < 10; i++) {
        const slide = document.createElement("div");
        slide.className = "min-w-[300px] bg-white shadow-lg rounded-lg overflow-hidden p-4";
        slide.innerHTML = `
       <a href="#">
            <img src="${dummyImages[i]}" class="w-full h-40 object-cover rounded-lg mb-2">
            <h3 class="text-xl font-semibold">${course} - Lesson ${i + 1}</h3>
            <p class="text-gray-600">This is an introductory lesson on ${course}.</p>
            <a href="#" class="mt-2 bg-purple-600 text-white px-4 py-2 rounded-lg inline-block">View Course Details</a>
            <button class="mt-2 bg-purple-600 text-white px-4 py-2 rounded-lg">Enroll</button>
        `;
        courseDetailsSlider.appendChild(slide);

        
    }
}











// Slider functionality
const slider = document.getElementById('slider');
document.getElementById('prev').addEventListener('click', () => {
    slider.scrollBy({ left: -250, behavior: 'smooth' });
});
document.getElementById('next').addEventListener('click', () => {
    slider.scrollBy({ left: 250, behavior: 'smooth' });
});







