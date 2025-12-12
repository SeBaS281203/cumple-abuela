import base64

# Leer el archivo de música
with open('assets/music/musica.mp3', 'rb') as f:
    audio_base64 = base64.b64encode(f.read()).decode('utf-8')

# Crear la data URL
data_url = f'data:audio/mpeg;base64,{audio_base64}'

# Leer el HTML
with open('index.html', 'r', encoding='utf-8') as f:
    html_content = f.read()

# Reemplazar la fuente de audio
# Buscar la línea con src="assets/music/musica.mp3"
old_src = '<source src="assets/music/musica.mp3" type="audio/mpeg">'
new_src = f'<source src="{data_url}" type="audio/mpeg">'

if old_src in html_content:
    html_content = html_content.replace(old_src, new_src)
    print(f'✓ Música incrustada (tamaño base64: {len(data_url)} caracteres)')
else:
    print('✗ No se encontró la etiqueta de audio en el HTML')
    print('Intentando con búsqueda más flexible...')
    import re
    pattern = r'<source src="assets/music/musica\.mp3" type="audio/mpeg">'
    if re.search(pattern, html_content):
        html_content = re.sub(pattern, new_src, html_content)
        print(f'✓ Música incrustada (tamaño base64: {len(data_url)} caracteres)')

# Guardar el HTML actualizado
with open('index.html', 'w', encoding='utf-8') as f:
    f.write(html_content)

print('✓ HTML actualizado con música incrustada!')
