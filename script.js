/**
 * Utility function to handle fetch with error casting
 */
async function fetchWithError(url) {
    const response = await fetch(url);
    if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
    }
    return response.json();
}

/**
 * Utility function for showing loading state
 */
function showLoading(containerId) {
    const container = document.getElementById(containerId);
    container.innerHTML = `<div class="loader"></div>`;
}

/**
 * Utility function for showing error state
 */
function showError(containerId, message) {
    const container = document.getElementById(containerId);
    container.innerHTML = `
        <div class="error-msg">
            <i class="fas fa-exclamation-triangle"></i>
            <p>${message}</p>
        </div>
    `;
}

/**
 * 1. Dog Finder
 */
async function fetchDog() {
    const contentId = 'dog-content';
    const btn = document.getElementById('btn-dog');

    try {
        btn.disabled = true;
        showLoading(contentId);

        const data = await fetchWithError('https://dog.ceo/api/breeds/image/random');

        // Extract breed from URL (format: https://images.dog.ceo/breeds/hound-afghan/n02088632_142.jpg)
        const urlParts = data.message.split('/');
        const breedIndex = urlParts.indexOf('breeds') + 1;
        let breed = urlParts[breedIndex] || 'Unknown Breed';
        // Clean up breed name (e.g., hound-afghan -> Afghan Hound)
        breed = breed.split('-').reverse().join(' ');

        const container = document.getElementById(contentId);
        container.innerHTML = `
            <div class="dog-container" style="animation: fadeIn 0.5s ease">
                <img src="${data.message}" alt="Random Dog" class="dog-image">
                <p class="dog-breed">${breed}</p>
            </div>
        `;

        // Update button text to offer copying
        btn.innerHTML = '<i class="fas fa-copy"></i> Copy Image URL';
        btn.onclick = () => copyToClipboard(data.message, btn);

    } catch (error) {
        showError(contentId, 'Failed to fetch the dog image.');
        btn.innerHTML = 'Try Again';
        btn.onclick = fetchDog;
    } finally {
        btn.disabled = false;
    }
}

async function copyToClipboard(text, btnElement) {
    try {
        await navigator.clipboard.writeText(text);
        const originalHtml = btnElement.innerHTML;
        btnElement.innerHTML = '<i class="fas fa-check"></i> Copied!';
        setTimeout(() => {
            btnElement.innerHTML = '<i class="fas fa-sync-alt"></i> Get Another Dog';
            btnElement.onclick = fetchDog;
        }, 2000);
    } catch (err) {
        console.error('Failed to copy', err);
    }
}

/**
 * 2. Joke Generator
 */
async function fetchJoke() {
    const contentId = 'joke-content';
    const btn = document.getElementById('btn-joke');
    const nextBtn = document.getElementById('btn-joke-next');

    try {
        btn.disabled = true;
        nextBtn.classList.add('hidden');
        showLoading(contentId);

        const data = await fetchWithError('https://official-joke-api.appspot.com/random_joke');

        const container = document.getElementById(contentId);
        container.innerHTML = `
            <div class="joke-container" style="animation: fadeIn 0.5s ease">
                <p class="setup">${data.setup}</p>
                <p class="punchline" id="punchline">${data.punchline}</p>
            </div>
        `;

        // Transform main button to reveal punchline
        btn.innerHTML = 'Reveal Punchline';
        btn.disabled = false;
        btn.onclick = () => {
            document.getElementById('punchline').classList.add('visible');
            btn.innerHTML = '<i class="fas fa-check"></i> Revealed';
            btn.disabled = true;

            // Show next joke button
            nextBtn.classList.remove('hidden');
            nextBtn.disabled = false;
        };

    } catch (error) {
        showError(contentId, 'Failed to fetch a joke.');
        btn.innerHTML = 'Try Again';
        btn.disabled = false;
        btn.onclick = fetchJoke;
    }
}

/**
 * 3. Random User Profile
 */
async function fetchUser() {
    const contentId = 'user-content';
    const btn = document.getElementById('btn-user');

    try {
        btn.disabled = true;
        showLoading(contentId);

        const data = await fetchWithError('https://randomuser.me/api/');
        const user = data.results[0];

        const container = document.getElementById(contentId);
        container.innerHTML = `
            <div class="user-profile" style="animation: fadeIn 0.5s ease">
                <img src="${user.picture.large}" alt="Profile Picture" class="user-avatar">
                <p class="user-name">${user.name.first} ${user.name.last}</p>
                <p class="user-detail"><i class="fas fa-envelope"></i> ${user.email}</p>
                <p class="user-detail"><i class="fas fa-map-marker-alt"></i> ${user.location.country}</p>
                <p class="user-detail"><i class="fas fa-birthday-cake"></i> Age: ${user.dob.age}</p>
                <p class="user-detail"><i class="fas fa-phone"></i> ${user.phone}</p>
            </div>
        `;

        btn.innerHTML = '<i class="fas fa-sync-alt"></i> Get New User';
    } catch (error) {
        showError(contentId, 'Failed to fetch user profile.');
        btn.innerHTML = 'Try Again';
    } finally {
        btn.disabled = false;
    }
}

/**
 * 4. Posts Section
 */
async function fetchPosts() {
    const contentId = 'posts-content';
    const btn = document.getElementById('btn-posts');

    try {
        btn.disabled = true;
        showLoading(contentId);

        const data = await fetchWithError('https://jsonplaceholder.typicode.com/posts');
        const posts = data.slice(0, 5); // Limit to 5

        const postsHtml = posts.map(post => `
            <li class="post-item">${post.title}</li>
        `).join('');

        const container = document.getElementById(contentId);
        container.innerHTML = `
            <ul class="posts-list" style="animation: fadeIn 0.5s ease">
                ${postsHtml}
            </ul>
        `;

        btn.innerHTML = '<i class="fas fa-sync-alt"></i> Refresh Posts';
    } catch (error) {
        showError(contentId, 'Failed to fetch posts.');
        btn.innerHTML = 'Try Again';
    } finally {
        btn.disabled = false;
    }
}

// Event Listeners
document.getElementById('btn-dog').addEventListener('click', fetchDog);
document.getElementById('btn-joke').addEventListener('click', fetchJoke);
document.getElementById('btn-joke-next').addEventListener('click', fetchJoke);
document.getElementById('btn-user').addEventListener('click', fetchUser);
document.getElementById('btn-posts').addEventListener('click', fetchPosts);