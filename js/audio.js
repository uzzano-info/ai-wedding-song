// audio.js - 오디오 플레이어 UI 로직 (진행바 포함)

document.addEventListener('DOMContentLoaded', () => {
    let currentData = null; // { btn, bar, fill, timeText, interval, currentTime, duration }

    const playBtns = document.querySelectorAll('.toggle-play');

    function formatTime(seconds) {
        const m = Math.floor(seconds / 60);
        const s = Math.floor(seconds % 60);
        return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
    }

    function resetCurrent() {
        if (!currentData) return;
        currentData.btn.querySelector('.icon-play').style.display = 'block';
        currentData.btn.querySelector('.icon-pause').style.display = 'none';
        currentData.btn.classList.remove('playing');
        clearInterval(currentData.interval);
        currentData = null;
    }

    function findProgressComponents(btn) {
        let wrapper = null;
        if (btn.closest('.audio-player-hero')) {
            wrapper = btn.closest('.audio-player-hero').querySelector('.progress-wrapper');
        } else if (btn.closest('.audio-card')) {
            wrapper = btn.closest('.audio-card').querySelector('.progress-wrapper');
        }

        if (!wrapper) return null;

        return {
            bar: wrapper.querySelector('.seek-bar'),
            fill: wrapper.querySelector('.progress-fill'),
            timeText: wrapper.querySelector('.time-current')
        };
    }

    function updateProgressUI(data) {
        const percentage = (data.currentTime / data.duration) * 100;
        if (data.bar) data.bar.value = data.currentTime;
        if (data.fill) data.fill.style.width = `${percentage}%`;
        if (data.timeText) data.timeText.textContent = formatTime(data.currentTime);
    }

    // 초기화 - 진행바 이벤트 연결
    document.querySelectorAll('.progress-wrapper').forEach(wrapper => {
        const bar = wrapper.querySelector('.seek-bar');
        const fill = wrapper.querySelector('.progress-fill');
        const timeText = wrapper.querySelector('.time-current');

        if (bar) {
            bar.addEventListener('input', (e) => {
                const val = parseFloat(e.target.value);
                const max = parseFloat(e.target.max);
                const percentage = (val / max) * 100;

                if (fill) fill.style.width = `${percentage}%`;
                if (timeText) timeText.textContent = formatTime(val);

                // 만약 현재 재생 중인 요소라면 currentTime 업데이트
                if (currentData && currentData.bar === bar) {
                    currentData.currentTime = val;
                }
            });
        }
    });

    playBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();

            // 같은 버튼을 다시 누른 경우 -> 일시정지
            if (currentData && currentData.btn === btn) {
                resetCurrent();
                return;
            }

            // 다른 버튼이 재생 중이었다면 정지
            if (currentData) {
                resetCurrent();
            }

            // 새 재생 준비
            const comps = findProgressComponents(btn);
            if (!comps || !comps.bar) return;

            btn.querySelector('.icon-play').style.display = 'none';
            btn.querySelector('.icon-pause').style.display = 'block';
            btn.classList.add('playing');

            const duration = parseFloat(comps.bar.max || 100);
            let currentTime = parseFloat(comps.bar.value || 0);

            if (currentTime >= duration) {
                currentTime = 0; // 끝났으면 처음부터
            }

            const interval = setInterval(() => {
                currentTime += 1;

                if (currentData) currentData.currentTime = currentTime;

                updateProgressUI({
                    currentTime,
                    duration,
                    bar: comps.bar,
                    fill: comps.fill,
                    timeText: comps.timeText
                });

                if (currentTime >= duration) {
                    resetCurrent();
                }
            }, 1000);

            currentData = {
                btn,
                ...comps,
                interval,
                currentTime,
                duration
            };
        });
    });
});
