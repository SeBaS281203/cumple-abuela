#!/usr/bin/env python3
"""
Script to add new photos (foto7.jpg and foto8.jpg) to the HTML file
Converts images to base64 and inserts photo-card divs
"""

import os
import base64
from pathlib import Path

def image_to_base64(image_path):
    """Convert an image file to base64 string"""
    with open(image_path, 'rb') as image_file:
        return base64.b64encode(image_file.read()).decode('utf-8')

def create_photo_card(photo_num, alt_text, label_text, base64_data):
    """Create a photo card div with embedded base64 image"""
    return f'''                <!-- Tarjeta {photo_num} -->
                <div class="photo-card">
                    <img src="data:image/jpeg;base64,{base64_data}" alt="{alt_text}">
                    <div class="photo-label">{label_text}</div>
                </div>'''

def main():
    # Paths
    assets_dir = Path(__file__).parent / "assets" / "img"
    html_file = Path(__file__).parent / "index.html"
    
    # Check if new photos exist
    foto7 = assets_dir / "foto7.jpg"
    foto8 = assets_dir / "foto8.jpg"
    
    if not foto7.exists() or not foto8.exists():
        print("❌ Error: foto7.jpg or foto8.jpg not found in assets/img/")
        print(f"   Looking for files in: {assets_dir}")
        return False
    
    print("✓ Found foto7.jpg and foto8.jpg")
    
    # Convert images to base64
    print("Converting images to base64...")
    try:
        base64_foto7 = image_to_base64(str(foto7))
        base64_foto8 = image_to_base64(str(foto8))
        print("✓ Conversion complete")
    except Exception as e:
        print(f"❌ Error converting images: {e}")
        return False
    
    # Create photo cards
    print("Creating photo cards...")
    card7 = create_photo_card(7, "Foto de celebración", "Celebración especial", base64_foto7)
    card8 = create_photo_card(8, "Momentos felices", "Momentos de alegría", base64_foto8)
    
    new_cards = card7 + "\n\n" + card8
    
    # Read HTML file
    with open(html_file, 'r', encoding='utf-8') as f:
        html_content = f.read()
    
    # Find insertion point (before closing </section> of gallery)
    # Look for the pattern: closing div of photo-card followed by closing divs, then </section>
    insertion_marker = '            </div>\n        </section>\n\n        <!-- SECCIÓN: RECUERDOS ESPECIALES -->'
    
    if insertion_marker not in html_content:
        print("❌ Error: Could not find insertion point in HTML")
        return False
    
    print("✓ Found insertion point")
    
    # Insert new photo cards
    replacement = f'                {new_cards}\n            </div>\n        </section>\n\n        <!-- SECCIÓN: RECUERDOS ESPECIALES -->'
    new_content = html_content.replace(insertion_marker, replacement)
    
    # Write updated HTML
    with open(html_file, 'w', encoding='utf-8') as f:
        f.write(new_content)
    
    print("✓ Successfully added foto7 and foto8 to index.html")
    print("\n✓ Next steps:")
    print("  1. Test locally: Open index.html in your browser")
    print("  2. Verify all 8 photos appear in the gallery")
    print("  3. Push to GitHub: git add index.html && git commit -m 'Add fotos 7 y 8' && git push")
    print("  4. Visit GitHub Pages to verify deployment")
    
    return True

if __name__ == "__main__":
    success = main()
    exit(0 if success else 1)
