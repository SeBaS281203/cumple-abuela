import base64
import os

# Directorio de fotos
img_dir = r'c:\Users\ninoj\Downloads\CumpleAbuela\assets\img'

# Convertir cada foto a base64
for i in range(1, 7):
    file_path = os.path.join(img_dir, f'foto{i}.jpg')
    
    if os.path.exists(file_path):
        with open(file_path, 'rb') as f:
            img_data = f.read()
            base64_str = base64.b64encode(img_data).decode('utf-8')
            # Guardar en archivo temporal
            with open(f'foto{i}_base64.txt', 'w') as out:
                out.write(f'data:image/jpeg;base64,{base64_str}')
            print(f"✓ foto{i}.jpg convertida")
    else:
        print(f"✗ foto{i}.jpg no encontrada")
