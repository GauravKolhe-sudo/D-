document.addEventListener('DOMContentLoaded', () => {
    // Copy button functionality
    const copyButtons = document.querySelectorAll('.copy-btn');

    copyButtons.forEach(button => {
        button.addEventListener('click', async () => {
            const container = button.closest('.code-container');
            const code = container.querySelector('code').innerText;

            try {
                await navigator.clipboard.writeText(code);
                
                // Visual feedback
                const originalText = button.innerHTML;
                button.innerHTML = '<i class="fas fa-check"></i> Copied!';
                button.classList.add('copied');

                setTimeout(() => {
                    button.innerHTML = originalText;
                    button.classList.remove('copied');
                }, 2000);
            } catch (err) {
                console.error('Failed to copy: ', err);
            }
        });
    });

    // Sidebar item switching logic
    const historyItems = document.querySelectorAll('.history-item');
    const chatDisplays = document.querySelectorAll('.chat-display');
    const activeChatTitle = document.getElementById('activeChatTitle');

    historyItems.forEach(item => {
        item.addEventListener('click', () => {
            // Update sidebar active state
            historyItems.forEach(i => i.classList.remove('active'));
            item.classList.add('active');

            // Switch chat display
            const targetId = item.getAttribute('data-target');
            chatDisplays.forEach(display => {
                display.classList.remove('active');
                if (display.id === targetId) {
                    display.classList.add('active');
                }
            });

            // Update header title
            activeChatTitle.innerText = item.querySelector('span').innerText;
        });
    });

    // Handle Enter key in input
    const chatInput = document.querySelector('.input-wrapper input');
    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            alert(`This is a demo interface. Solutions for ${activeChatTitle.innerText} are already provided.`);
            chatInput.value = '';
        }
    });

    // Send button click
    const sendBtn = document.querySelector('.send-btn');
    sendBtn.addEventListener('click', () => {
        alert(`This is a demo interface. Solutions for ${activeChatTitle.innerText} are already provided.`);
        chatInput.value = '';
    });
});
