const videos = [
    {
        id: 1,
        thumbnail_img: './media/thumbnail-1.webp',
        channel_img: './media/channel-1.jpeg',
        title: 'Talking Tech and AI with Google CEO Sundar Pichai!',
        name: 'Marques Brownlee',
        views: '3.4M views • 6 months ago',
        duration: '14:20',
        link: 'https://www.youtube.com/watch?v=n2RNcPRtAiY',
        subs: '21.1M',
    },
    {
        id: 2,
        thumbnail_img: './media/thumbnail-2.webp',
        channel_img: './media/channel-2.jpeg',
        title: 'Try Not To Laugh Challenge #9 ',
        name: 'Markiplier',
        views: '19M views • 4 years ago',
        duration: '12:35',
        link: 'https://www.youtube.com/watch?v=mP0RAo9SKZk',
        subs: '38.8M',
    },
    {
        id: 3,
        thumbnail_img: './media/thumbnail-3.webp',
        channel_img: './media/channel-3.jpeg',
        title: 'Crazy Tik Toks Taken Moments Before DISASTER ',
        name: 'SSSniperWolf',
        views: '12M views • 1 year ago',
        duration: '10:15',
        link: 'https://www.youtube.com/watch?v=FgjPQQeTh1w',
        subs: '35M',
    },
    {
        id: 4,
        thumbnail_img: './media/thumbnail-4.webp',
        channel_img: './media/channel-4.jpeg',
        title: 'The Simplest Math Problem No One Can Solve - Collatz Conjecture',
        name: 'Veritasium',
        views: '18M views • 4 months ago',
        duration: '22:08',
        link: 'https://www.youtube.com/watch?v=094y1Z2wpJg',
        subs: '21.1M',
    },
    {
        id: 5,
        thumbnail_img: './media/thumbnail-5.webp',
        channel_img: './media/channel-5.jpeg',
        title: "Kadane's Algorithm to Maximum Sum Subarray Problem",
        name: 'CS Dojo',
        views: '519k views • 5 years ago',
        duration: '14:12',
        link: 'https://www.youtube.com/watch?v=86CQq3pKSUw',
        subs: '1.95M',
    },
    {
        id: 6,
        thumbnail_img: './media/thumbnail-6.webp',
        channel_img: './media/channel-6.jpeg',
        title: "Anything You Can Fit In The Circle I'll Pay For",
        name: 'MrBeast',
        views: '141M views • 1 year ago',
        duration: '19:59',
        link: 'https://www.youtube.com/watch?v=yXWw0_UfSFg',
        subs: '508M',
    },
    {
        id: 7,
        thumbnail_img: './media/thumbnail-7.webp',
        channel_img: './media/channel-7.jpeg',
        title: "Why Planes Don't Fly Over Tibet",
        name: 'RealLifeLore',
        views: '6.6M views • 1 year ago',
        duration: '10:30',
        link: 'https://www.youtube.com/watch?v=fNVa1qMbF9Y',
        subs: '7.93M',
    },
    {
        id: 8,
        thumbnail_img: './media/thumbnail-8.webp',
        channel_img: './media/channel-8.jpeg',
        title: "Inside The World's Biggest Passenger Plane",
        name: 'Tech Vision',
        views: '3.7M views • 10 months ago',
        duration: '07:12',
        link: 'https://www.youtube.com/watch?v=lFm4EM1juls',
        subs: '820K',
    },
    {
        id: 9,
        thumbnail_img: './media/thumbnail-9.webp',
        channel_img: './media/channel-9.jpeg',
        title: 'The SECRET to Super Human STRENGTH',
        name: 'ThenX',
        views: '20M views • 3 years ago',
        duration: '11:52',
        link: 'https://www.youtube.com/watch?v=ixmxOlcrlUc',
        subs: '7.83M',
    },
    {
        id: 10,
        thumbnail_img: './media/thumbnail-10.webp',
        channel_img: './media/channel-10.jpeg',
        title: "How The World's Largest Cruise Ship Makes 30,000 Meals Every Day",
        name: 'Business Insider',
        views: '14M views • 1 year ago',
        duration: '16:43',
        link: 'https://www.youtube.com/watch?v=R2vXbFp5C9o',
        subs: '10.5M',
    },
    {
        id: 11,
        thumbnail_img: './media/thumbnail-11.webp',
        channel_img: './media/channel-11.jpeg',
        title: "Dubai's Crazy Underwater Train and Other Things #OnlyInDubai",
        name: 'Destination Tips',
        views: '3M views • 1 year ago',
        duration: '03:07',
        link: 'https://www.youtube.com/watch?v=0nZuYyXET3s',
        subs: '281K',
    },
    {
        id: 12,
        thumbnail_img: './media/thumbnail-12.webp',
        channel_img: './media/channel-12.jpeg',
        title: "What would happen if you didn't drink water? - Mia Nacamulli",
        name: 'Ted-Ed',
        views: '12M views • 5 years ago',
        duration: '04:52',
        link: 'https://www.youtube.com/watch?v=9iMGFqMmUFs',
        subs: '22.8M',
    },
];

const videoGrid = document.getElementById('video-grid');
const searchInput = document.querySelector('.search-bar');
const searchBtn = document.querySelector('.search-btn');
const menuBtn = document.querySelector('.menu-btn');
const sidebarBtns = document.querySelectorAll('.sidebar-btn');
const bellBtn = document.querySelector('.bell-btn');
const notifDropdown = document.getElementById('notifications-dropdown');
const notifBadge = document.getElementById('notif-badge');

// Render Videos
function renderVideos(videoData) {
    videoGrid.innerHTML = '';

    if (videoData.length === 0) {
        videoGrid.innerHTML =
            '<p style="grid-column: 1 / -1; text-align: center; color: var(--text-secondary); padding: 40px;">No results found.</p>';
        return;
    }

    const htmlString = videoData
        .map(
            (video) => `
        <article class="video-preview" data-link="${video.link}">
            <div class="video-preview-top">
                <img class="thumbnail" src="${video.thumbnail_img}" alt="${video.title} Thumbnail" loading="lazy" />
                <span class="video-time">${video.duration}</span>
            </div>
            <div class="video-preview-bottom">
                <div class="channel-container">
                    <img class="channel-img" src="${video.channel_img}" alt="${video.name} Channel" loading="lazy" />
                    <div class="channel-tooltip">
                        <img class="channel-tooltip-img" src="${video.channel_img}" alt="${video.name} Profile" />
                        <div class="channel-tooltip-info">
                            <p class="channel-tooltip-name">${video.name}</p>
                            <p class="channel-tooltip-subs">${video.subs} subscribers</p>
                        </div>
                    </div>
                </div>
                <div class="video-info">
                    <h3 class="title" title="${video.title}">${video.title}</h3>
                    <p class="name">${video.name}</p>
                    <p class="views">${video.views}</p>
                </div>
            </div>
        </article>
    `
        )
        .join('');

    videoGrid.insertAdjacentHTML('beforeend', htmlString);
}

renderVideos(videos);

// Video Navigation Click
videoGrid.addEventListener('click', (e) => {
    const videoCard = e.target.closest('.video-preview');
    if (videoCard) {
        const url = videoCard.getAttribute('data-link');
        if (url) {
            window.open(url, '_blank', 'noopener,noreferrer');
        }
    }
});

// Search
function handleSearch() {
    const query = searchInput.value.toLowerCase().trim();
    const filteredVideos = videos.filter(
        (video) =>
            video.title.toLowerCase().includes(query) ||
            video.name.toLowerCase().includes(query)
    );
    renderVideos(filteredVideos);
}

searchInput.addEventListener('input', handleSearch);
searchBtn.addEventListener('click', handleSearch);

// Hamburger Toggle
menuBtn.addEventListener('click', () => {
    document.body.classList.toggle('sidebar-closed');
});

// Sidebar Buttons
sidebarBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
        const navItem = btn.querySelector('span').textContent;
        alert(`Navigating to ${navItem}...`);
    });
});

// Notifications
bellBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    notifDropdown.classList.toggle('hidden');
    if (!notifBadge.classList.contains('hidden')) {
        notifBadge.classList.add('hidden');
    }
});

notifDropdown.addEventListener('click', (e) => {
    e.stopPropagation();
});

document.body.addEventListener('click', () => {
    if (!notifDropdown.classList.contains('hidden')) {
        notifDropdown.classList.add('hidden');
    }
});
