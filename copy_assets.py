
import os
import shutil

# Mapping of uploaded images to their destinations
image_mapping = {
    # Hero background
    'attached_assets/attached_assets/generated_images/Hero_background_gym_workout_4c4725a8.png': 'images/hero-bg.jpg',
    
    # About photo
    'attached_assets/attached_assets/generated_images/About_me_portrait_8846eb09.png': 'images/about-photo.jpg',
    
    # Program cards
    'attached_assets/attached_assets/generated_images/Home_workouts_program_card_508aef60.png': 'images/home-workout.jpg',
    'attached_assets/attached_assets/generated_images/Gym_plans_program_card_8c031801.png': 'images/gym-workout.jpg',
    'attached_assets/attached_assets/generated_images/Diet_plans_program_card_57a229c3.png': 'images/diet-plans.jpg',
    'attached_assets/attached_assets/generated_images/30-day_challenge_program_card_5749d792.png': 'images/challenge.jpg',
    
    # Transformation photos - using stock images for before/after
    'attached_assets/attached_assets/stock_images/fitness_transformati_40df4718.jpg': 'images/transformation-1-before.jpg',
    'attached_assets/attached_assets/generated_images/Transformation_after_photo_1_1006215c.png': 'images/transformation-1-after.jpg',
    
    'attached_assets/attached_assets/stock_images/fitness_transformati_dda28da4.jpg': 'images/transformation-2-before.jpg',
    'attached_assets/attached_assets/generated_images/Transformation_after_photo_2_b5da97b9.png': 'images/transformation-2-after.jpg',
    
    'attached_assets/attached_assets/stock_images/fitness_transformati_dfb882ed.jpg': 'images/transformation-3-before.jpg',
    'attached_assets/attached_assets/generated_images/Transformation_after_photo_3_45dea280.png': 'images/transformation-3-after.jpg',
    
    'attached_assets/attached_assets/stock_images/fitness_transformati_f61043b9.jpg': 'images/transformation-4-before.jpg',
    'attached_assets/attached_assets/generated_images/Transformation_after_photo_4_5ca4ea98.png': 'images/transformation-4-after.jpg',
    
    # Blog images
    'attached_assets/attached_assets/generated_images/Blog_card_fitness_tips_45de0a07.png': 'images/blog-1.jpg',
    'attached_assets/attached_assets/generated_images/Blog_card_nutrition_guide_e2b22c58.png': 'images/blog-2.jpg',
    'attached_assets/attached_assets/generated_images/Blog_card_wellness_lifestyle_e3dfb4e9.png': 'images/blog-3.jpg',
    'attached_assets/attached_assets/generated_images/Blog_card_strength_training_ad53f6ae.png': 'images/blog-4.jpg',
}

# Copy files
for source, destination in image_mapping.items():
    if os.path.exists(source):
        shutil.copy2(source, destination)
        print(f"✓ Copied {os.path.basename(source)} → {destination}")
    else:
        print(f"✗ Source not found: {source}")

print("\n✅ Image replacement complete! Your website now uses the uploaded images.")
