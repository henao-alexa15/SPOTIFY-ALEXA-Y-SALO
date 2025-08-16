document.addEventListener('DOMContentLoaded', () => {
    const songList = [
        // Canciones Románticas
        {
            title: 'Perfect',
            artist: 'Ed Sheeran',
            src: 'audio/perfect.mp3',
            albumArt: 'images/perfect.jpg'
        },
        {
            title: 'All of Me',
            artist: 'John Legend',
            src: 'audio/all_of_me.mp3',
            albumArt: 'images/all_of_me.jpg'
        },
        {
            title: 'Thinking Out Loud',
            artist: 'Ed Sheeran',
            src: 'audio/thinking_out_loud.mp3',
            albumArt: 'images/thinking_out_loud.jpg'
        },
        {
            title: 'A Thousand Years',
            artist: 'Christina Perri',
            src: 'audio/a_thousand_years.mp3',
            albumArt: 'images/a_thousand_years.jpg'
        },
        {
            title: 'I Will Always Love You',
            artist: 'Whitney Houston',
            src: 'audio/i_will_always_love_you.mp3',
            albumArt: 'images/i_will_always_love_you.jpg'
        },
        // Reguetón
        {
            title: 'Dákiti',
            artist: 'Bad Bunny & Jhay Cortez',
            src: 'audio/dakiti.mp3',
            albumArt: 'images/dakiti.jpg'
        },
        {
            title: 'Tusa',
            artist: 'Karol G & Nicki Minaj',
            src: 'audio/tusa.mp3',
            albumArt: 'images/tusa.jpg'
        },
        {
            title: 'Bichota',
            artist: 'Karol G',
            src: 'audio/bichota.mp3',
            albumArt: 'images/bichota.jpg'
        },
        {
            title: 'Yonaguni',
            artist: 'Bad Bunny',
            src: 'audio/yonaguni.mp3',
            albumArt: 'images/yonaguni.jpg'
        },
        {
            title: 'Pepas',
            artist: 'Farruko',
            src: 'audio/pepas.mp3',
            albumArt: 'images/pepas.jpg'
        }
    ];

    const songListContainer = document.getElementById('song-list');
    const songTitle = document.getElementById('song-title');
    const songArtist = document.getElementById('song-artist');
    const albumArt = document.querySelector('.album-art');
    const playPauseBtn = document.getElementById('play-pause-btn');
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    const progress = document.getElementById('progress');
    const audio = new Audio();

    let currentSongIndex = 0;
    let isPlaying = false;

    function loadSong(song) {
        songTitle.textContent = song.title;
        songArtist.textContent = song.artist;
        audio.src = song.src;
        albumArt.style.backgroundImage = `url(${song.albumArt})`;
        updateActiveSong();
    }

    function playSong() {
        isPlaying = true;
        playPauseBtn.innerHTML = '⏸'; // Pause Icon
        audio.play();
    }

    function pauseSong() {
        isPlaying = false;
        playPauseBtn.innerHTML = '▶'; // Play Icon
        audio.pause();
    }

    function updateActiveSong() {
        const songs = document.querySelectorAll('.song');
        songs.forEach((song, index) => {
            if (index === currentSongIndex) {
                song.classList.add('active');
            } else {
                song.classList.remove('active');
            }
        });
    }

    function displaySongs() {
        songListContainer.innerHTML = '';
        songList.forEach((song, index) => {
            const songElement = document.createElement('div');
            songElement.classList.add('song');
            songElement.innerHTML = `
                <p>${song.title}</p>
                <p class="artist">${song.artist}</p>
            `;
            songElement.addEventListener('click', () => {
                currentSongIndex = index;
                loadSong(songList[currentSongIndex]);
                playSong();
            });
            songListContainer.appendChild(songElement);
        });
    }

    playPauseBtn.addEventListener('click', () => {
        if (isPlaying) {
            pauseSong();
        } else {
            playSong();
        }
    });

    nextBtn.addEventListener('click', () => {
        currentSongIndex = (currentSongIndex + 1) % songList.length;
        loadSong(songList[currentSongIndex]);
        playSong();
    });

    prevBtn.addEventListener('click', () => {
        currentSongIndex = (currentSongIndex - 1 + songList.length) % songList.length;
        loadSong(songList[currentSongIndex]);
        playSong();
    });

    audio.addEventListener('timeupdate', () => {
        if (audio.duration) {
            progress.value = (audio.currentTime / audio.duration) * 100;
        }
    });

    progress.addEventListener('input', () => {
        if (audio.duration) {
            audio.currentTime = (progress.value / 100) * audio.duration;
        }
    });

    audio.addEventListener('ended', () => {
        nextBtn.click();
    });

    // Initial Load
    displaySongs();
    loadSong(songList[currentSongIndex]);
});