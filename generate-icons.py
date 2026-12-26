#!/usr/bin/env python3
"""
Script pour generer les icones PNG a partir du SVG pour TowerControl
Necessite: pip install cairosvg
"""

import cairosvg
import os
import sys

def generate_png_from_svg(svg_file, output_png, width, height):
    """Convertit un fichier SVG en PNG avec une taille specifiee"""
    try:
        cairosvg.svg2png(
            url=svg_file,
            write_to=output_png,
            output_width=width,
            output_height=height
        )
        print(f"✅ Icone generée: {output_png} ({width}x{height})")
        return True
    except Exception as e:
        print(f"❌ Erreur lors de la generation de {output_png}: {e}")
        return False

def main():
    print("Génération des icônes PNG pour TowerControl...")
    print("=" * 60)
    
    # Chemins des fichiers
    svg_file = "icon.svg"
    icon_192 = "icon-192x192.png"
    icon_512 = "icon-512x512.png"
    
    # Verifier que le fichier SVG existe
    if not os.path.exists(svg_file):
        print(f"❌ Fichier {svg_file} introuvable!")
        print("Placez ce script dans le dossier TowerControl_Smartphone")
        print("ou verifiez que icon.svg existe.")
        sys.exit(1)
    
    # Verifier que cairosvg est installe
    try:
        import cairosvg
    except ImportError:
        print("❌ Le module cairosvg n'est pas installé!")
        print()
        print("Pour l'installer, executez:")
        print("  pip install cairosvg")
        print()
        print("Si vous n'avez pas pip, installez Python d'abord:")
        print("  https://www.python.org/downloads/")
        sys.exit(1)
    
    # Generer les icones
    print(f"Trouvé: {svg_file}")
    print()
    
    success = True
    
    # Generer icon-192x192.png
    if generate_png_from_svg(svg_file, icon_192, 192, 192):
        print()
    else:
        success = False
    
    # Generer icon-512x512.png
    if generate_png_from_svg(svg_file, icon_512, 512, 512):
        print()
    else:
        success = False
    
    if success:
        print("=" * 60)
        print("✅ Toutes les icônes ont été générées avec succès!")
        print()
        print("Fichiers créés:")
        print(f"  - {icon_192}")
        print(f"  - {icon_512}")
        print()
        print("Vous pouvez maintenant pousser ces fichiers sur GitHub:")
        print("  git add icon-192x192.png icon-512x512.png")
        print("  git commit -m 'Ajout des icônes PNG'")
        print("  git push origin main")
    else:
        print("=" * 60)
        print("❌ Certaines icônes n'ont pas pu être générées")
        print("Vérifiez que le fichier SVG est valide")
        sys.exit(1)

if __name__ == "__main__":
    main()
