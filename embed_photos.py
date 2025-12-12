import base64
import re

# Leer el HTML actual
with open('index.html', 'r', encoding='utf-8') as f:
    html_content = f.read()

# Convertir cada foto a base64 e incrustar en el HTML
for i in range(1, 7):
    try:
        # Leer la foto
        with open(f'assets/img/foto{i}.jpg', 'rb') as img_file:
            img_base64 = base64.b64encode(img_file.read()).decode('utf-8')
            data_url = f'data:image/jpeg;base64,{img_base64}'
            
            # Reemplazar la URL en el HTML
            pattern = f'src="assets/img/foto{i}\\.jpg"'
            replacement = f'src="{data_url}"'
            html_content = re.sub(pattern, replacement, html_content)
            print(f'Foto {i} incrustada (base64 size: {len(data_url)} chars)')
    except Exception as e:
        print(f'Error with foto{i}: {e}')

# Guardar el HTML actualizado
with open('index.html', 'w', encoding='utf-8') as f:
    f.write(html_content)

print('HTML updated with embedded photos!')
