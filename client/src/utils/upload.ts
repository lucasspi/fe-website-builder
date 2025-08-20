export const upload = (): Promise<string> =>
  new Promise((resolve, reject) => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'application/json';
    input.onchange = async () => {
      try {
        const file = input.files?.[0];
        if (!file) {
          resolve('');
          return;
        }
        const text = await file.text();
        resolve(text);
      } catch (error) {
        reject(error);
      }
    };
    input.oncancel = () => resolve('');
    document.body.appendChild(input);
    input.click();
    document.body.removeChild(input);
  });
