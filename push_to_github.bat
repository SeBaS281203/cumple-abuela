@echo off
REM Script para hacer push a GitHub con los cambios
REM Asegúrate de tener Git instalado antes de ejecutar este archivo

echo Agregando cambios...
git add index.html add_new_photos.py

echo Haciendo commit...
git commit -m "Agregar fotos 7 y 8 + autoplay para música"

echo Haciendo push a GitHub...
git push

echo ✓ ¡Cambios publicados en GitHub!
echo Verifica en tu repositorio: https://github.com/tu-usuario/tu-repo
pause
