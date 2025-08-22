// Dark mode toggle
// Search functionality
// Navigation logic

document.addEventListener('DOMContentLoaded', function() {
    // Navigation for pagination
    const pagination = document.querySelector('.pagination');
    if (pagination) {
        pagination.innerHTML = `
            <button class="page-btn" id="prev-page">Previous</button>
            <span class="page-numbers">
                <button class="page-btn page-number" data-page="1">1</button>
                <button class="page-btn page-number" data-page="2">2</button>
                <button class="page-btn page-number" data-page="3">3</button>
                ...
            </span>
            <button class="page-btn" id="next-page">Next</button>
        `;
        let currentPage = 1;
        const pageButtons = document.querySelectorAll('.page-number');
        pageButtons.forEach(btn => {
            btn.addEventListener('click', function() {
                currentPage = parseInt(this.dataset.page);
                // Simulate loading posts for the selected page
                alert('Loading Page ' + currentPage);
            });
        });
        document.getElementById('prev-page').addEventListener('click', function() {
            if (currentPage > 1) {
                currentPage--;
                alert('Loading Page ' + currentPage);
            }
        });
        document.getElementById('next-page').addEventListener('click', function() {
            currentPage++;
            alert('Loading Page ' + currentPage);
        });
    }

    // Enhanced Category filtering on categories.html
    const categoryBtns = document.querySelectorAll('.category-btn');
    const filteredPosts = document.querySelector('.filtered-posts');
    if (categoryBtns.length && filteredPosts) {
        // Hide all category posts initially except Tech
        document.querySelectorAll('.category-posts').forEach(div => {
            if (div.dataset.category === 'Tech') {
                div.style.display = '';
            } else {
                div.style.display = 'none';
            }
        });
        categoryBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                const cat = this.dataset.category;
                document.querySelectorAll('.category-posts').forEach(div => {
                    div.style.display = (div.dataset.category === cat) ? '' : 'none';
                });
            });
        });
    }

    // Prepare for world news search (API integration placeholder)
    const searchForm = document.getElementById('search-form');
    if (searchForm) {
        searchForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const query = document.getElementById('search-input').value.trim();
            if (query) {
                // Placeholder: In production, fetch from a world news API
                alert('Searching world news for: ' + query + '\n(Feature coming soon: will fetch news from global sources!)');
            }
        });
    }

    // Contact form validation
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            let valid = true;
            const name = document.getElementById('name');
            const email = document.getElementById('email');
            const subject = document.getElementById('subject');
            const message = document.getElementById('message');
            if (!name.value.trim()) valid = false;
            if (!email.value.trim() || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.value)) valid = false;
            if (!subject.value.trim()) valid = false;
            if (!message.value.trim()) valid = false;
            const formMsg = document.getElementById('form-message');
            if (valid) {
                formMsg.textContent = 'Thank you for your message!';
                formMsg.style.color = 'green';
                contactForm.reset();
            } else {
                formMsg.textContent = 'Please fill in all fields with valid information.';
                formMsg.style.color = 'red';
            }
        });
    }
});
