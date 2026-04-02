import sys
import os

try:
    from rembg import remove
    from PIL import Image

    print("Removing bg for rupesh...")
    input_path = 'public/rupesh.jpg'
    output_path = 'public/rupesh.png'
    input_img = Image.open(input_path)
    output_img = remove(input_img)
    output_img.save(output_path)

    print("Removing bg for rajveer...")
    input_path2 = 'public/rajveer.jpg'
    output_path2 = 'public/rajveer.png'
    input_img2 = Image.open(input_path2)
    output_img2 = remove(input_img2)
    output_img2.save(output_path2)

    print("Successfully removed backgrounds using rembg!")
    
except Exception as e:
    print(f"rembg failed: {e}")
    print("Falling back to flood-fill background removal...")
    from PIL import Image
    from collections import deque

    def remove_black_bg_flood_fill(input_path, output_path):
        img = Image.open(input_path).convert("RGBA")
        width, height = img.size
        pixels = img.load()
        
        visited = set()
        queue = deque()
        
        # Start from top-left corners to seed
        queue.append((0,0))
        queue.append((width-1, 0))
            
        while queue:
            x, y = queue.popleft()
            if (x, y) in visited:
                continue
            visited.add((x, y))
            
            r, g, b, a = pixels[x, y]
            if r < 40 and g < 40 and b < 40:
                pixels[x, y] = (0, 0, 0, 0)
                if x+1 < width: queue.append((x+1, y))
                if x-1 >= 0: queue.append((x-1, y))
                if y+1 < height: queue.append((x, y+1))
                if y-1 >= 0: queue.append((x, y-1))

        img.save(output_path, "PNG")

    remove_black_bg_flood_fill("public/rupesh.jpg", "public/rupesh.png")
    remove_black_bg_flood_fill("public/rajveer.jpg", "public/rajveer.png")
    print("Successfully removed backgrounds using fallback!")
