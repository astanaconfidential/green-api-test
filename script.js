async function callGreenAPI(method, body = null) {
        const idInstance = document.getElementById('idInstance').value.trim();
        const apiToken = document.getElementById('apiToken').value.trim();
        const responseArea = document.getElementById('response');

        if (!idInstance || !apiToken) {
            responseArea.value = "❌ Ошибка: Введите idInstance и ApiTokenInstance!";
            return;
        }

        const url = `https://api.green-api.com/waInstance${idInstance}/${method}/${apiToken}`;
        
        responseArea.value = `Loading......`;

        try {
            const options = {
                method: body ? 'POST' : 'GET',
                headers: {
                    'Content-Type': 'application/json'
                }
            };

            if (body) {
                options.body = JSON.stringify(body);
            }

            const res = await fetch(url, options);
            const data = await res.json();

           
            responseArea.value = `✅ ${method} — Статус: ${res.status}\n\n` +
                                JSON.stringify(data, null, 2);

            if (res.ok) {
                console.log(`✅ ${method} успешно выполнен`, data);
            } else {
                console.error(`❌ Ошибка ${method}`, data);
            }

        } catch (error) {
            responseArea.value = `❌ Ошибка соединения:\n${error.message}\n\n` +
                               `Убедитесь, что:\n` +
                               `1. idInstance и ApiTokenInstance верные\n` +
                               `2. Инстанс авторизован (QR-код отсканирован)`;
            console.error(error);
        }
    }

    
    function getSettings() {
        callGreenAPI('getSettings');
    }

    
    function getStateInstance() {
        callGreenAPI('getStateInstance');
    }

    
    function sendMessage() {
        const chatId = document.getElementById('chatId').value.trim();
        const message = document.getElementById('message').value.trim();

        if (!chatId) {
            alert('Введите номер телефона (chatId)!');
            return;
        }
        if (!message) {
            alert('Введите текст сообщения!');
            return;
        }

        const body = {
            chatId: chatId,
            message: message
        };

        callGreenAPI('sendMessage', body);
    }

    
    function sendFileByUrl() {
        const chatId = document.getElementById('fileChatId').value.trim();
        const urlFile = document.getElementById('fileUrl').value.trim();

        if (!chatId) {
            alert('Введите номер телефона для файла!');
            return;
        }
        if (!urlFile) {
            alert('Введите ссылку на файл (urlFile)!');
            return;
        }

        const body = {
            chatId: chatId,
            urlFile: urlFile,
            fileName: urlFile.split('/').pop() || 'file', // автоматически берём имя файла
            caption: document.getElementById('fileCaption') ? 
                     document.getElementById('fileCaption').value.trim() : ''
        };

        callGreenAPI('sendFileByUrl', body);
    }


    document.addEventListener('DOMContentLoaded', () => {
        const inputs = document.querySelectorAll('input[type="text"]');
        inputs.forEach(input => {
            input.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    const button = input.closest('div').querySelector('button');
                    if (button) button.click();
                }
            });
        });

        console.log('%cGREEN-API тестер загружен успешно!', 'color: green; font-weight: bold');
    });
