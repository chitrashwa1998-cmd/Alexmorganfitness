from PIL import Image, ImageDraw, ImageFont
import os

def create_placeholder_image(width, height, text, filename, bg_color, text_color):
    image = Image.new('RGB', (width, height), color=bg_color)
    draw = ImageDraw.Draw(image)
    
    try:
        font = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", 40)
    except:
        font = ImageFont.load_default()
    
    bbox = draw.textbbox((0, 0), text, font=font)
    text_width = bbox[2] - bbox[0]
    text_height = bbox[3] - bbox[1]
    
    x = (width - text_width) // 2
    y = (height - text_height) // 2
    
    draw.text((x, y), text, fill=text_color, font=font)
    
    image.save(os.path.join('images', filename))
    print(f"Created {filename}")

os.makedirs('images', exist_ok=True)

create_placeholder_image(1920, 1080, "Hero Background", "hero-bg.jpg", (45, 45, 45), (255, 255, 255))

create_placeholder_image(600, 600, "Alex Morgan", "about-photo.jpg", (90, 90, 90), (255, 255, 255))

create_placeholder_image(800, 533, "Home Workout", "home-workout.jpg", (60, 60, 60), (255, 255, 255))
create_placeholder_image(800, 533, "Gym Training", "gym-workout.jpg", (70, 70, 70), (255, 255, 255))
create_placeholder_image(800, 533, "Nutrition Plans", "diet-plans.jpg", (80, 80, 80), (255, 255, 255))
create_placeholder_image(800, 533, "30-Day Challenge", "challenge.jpg", (55, 55, 55), (255, 255, 255))

create_placeholder_image(800, 500, "Sarah - Before", "transformation-1-before.jpg", (100, 100, 100), (255, 255, 255))
create_placeholder_image(800, 500, "Sarah - After", "transformation-1-after.jpg", (50, 120, 80), (255, 255, 255))

create_placeholder_image(800, 500, "Mike - Before", "transformation-2-before.jpg", (100, 100, 100), (255, 255, 255))
create_placeholder_image(800, 500, "Mike - After", "transformation-2-after.jpg", (50, 120, 80), (255, 255, 255))

create_placeholder_image(800, 500, "Jessica - Before", "transformation-3-before.jpg", (100, 100, 100), (255, 255, 255))
create_placeholder_image(800, 500, "Jessica - After", "transformation-3-after.jpg", (50, 120, 80), (255, 255, 255))

create_placeholder_image(800, 500, "David - Before", "transformation-4-before.jpg", (100, 100, 100), (255, 255, 255))
create_placeholder_image(800, 500, "David - After", "transformation-4-after.jpg", (50, 120, 80), (255, 255, 255))

create_placeholder_image(800, 533, "Full-Body Workout", "blog-1.jpg", (65, 65, 65), (255, 255, 255))
create_placeholder_image(800, 533, "Nutrition Guide", "blog-2.jpg", (75, 75, 75), (255, 255, 255))
create_placeholder_image(800, 533, "Rest & Recovery", "blog-3.jpg", (85, 85, 85), (255, 255, 255))
create_placeholder_image(800, 533, "Strength Training", "blog-4.jpg", (95, 95, 95), (255, 255, 255))

print("\nAll images created successfully!")
