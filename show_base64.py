import base64

img_dir = r'c:\Users\ninoj\Downloads\CumpleAbuela\assets\img'

print("<!-- FOTOS EN BASE64 PARA GITHUB PAGES -->")
for i in range(1, 7):
    try:
        with open(f'{img_dir}\\foto{i}.jpg', 'rb') as f:
            img_data = base64.b64encode(f.read()).decode()
            print(f'<!-- FOTO {i} -->')
            print(f'data:image/jpeg;base64,{img_data[:50]}...{img_data[-50:]}')
            print()
    except Exception as e:
        print(f'Error con foto{i}: {e}')
