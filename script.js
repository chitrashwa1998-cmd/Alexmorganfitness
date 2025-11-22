const transformations = [
    {
        name: "Sarah M.",
        result: "Lost 35 lbs in 4 months",
        testimonial: "Working with Alex has been life-changing! Not only did I lose weight, but I gained confidence and energy I never knew I had. The personalized approach made all the difference.",
        beforeImage: "images/transformation-1-before.jpg",
        afterImage: "images/transformation-1-after.jpg"
    },
    {
        name: "Mike T.",
        result: "Gained 20 lbs of muscle in 6 months",
        testimonial: "I've tried countless programs before, but Alex's approach to strength training completely transformed my physique. The results speak for themselves!",
        beforeImage: "images/transformation-2-before.jpg",
        afterImage: "images/transformation-2-after.jpg"
    },
    {
        name: "Jessica L.",
        result: "Lost 28 lbs in 3 months",
        testimonial: "The combination of personalized workouts and nutrition guidance helped me achieve results I never thought possible. I feel stronger and more confident than ever!",
        beforeImage: "images/transformation-3-before.jpg",
        afterImage: "images/transformation-3-after.jpg"
    },
    {
        name: "David R.",
        result: "Complete body transformation in 8 months",
        testimonial: "Alex didn't just help me transform my body - he helped me transform my entire lifestyle. The sustainable habits I've built will last a lifetime.",
        beforeImage: "images/transformation-4-before.jpg",
        afterImage: "images/transformation-4-after.jpg"
    }
];

const blogArticles = [
    {
        title: "Top 10 Exercises for a Full-Body Workout",
        category: "Training",
        content: `
            <h2>Top 10 Exercises for a Full-Body Workout</h2>
            
            <p>Building a strong, balanced physique doesn't require hours in the gym or fancy equipment. The key is focusing on compound movements that engage multiple muscle groups simultaneously. Here are the top 10 exercises that will give you the most bang for your buck.</p>

            <h3>1. Squats</h3>
            <p>The king of all exercises. Squats work your quads, hamstrings, glutes, core, and even your upper back. Whether you use a barbell, dumbbells, or just your bodyweight, squats are essential for building lower body strength and power.</p>

            <h3>2. Deadlifts</h3>
            <p>Deadlifts target your entire posterior chain - hamstrings, glutes, lower back, traps, and forearms. This functional movement translates directly to real-world strength and athletic performance.</p>

            <h3>3. Push-Ups</h3>
            <p>A classic bodyweight exercise that builds chest, shoulders, triceps, and core strength. The beauty of push-ups is their versatility - you can do them anywhere and modify them to match your fitness level.</p>

            <h3>4. Pull-Ups</h3>
            <p>The ultimate test of relative strength. Pull-ups develop your back, biceps, and grip strength while also engaging your core for stability.</p>

            <h3>5. Lunges</h3>
            <p>Unilateral exercises like lunges help correct muscle imbalances while building strength, stability, and coordination. They're excellent for developing functional leg strength.</p>

            <h3>6. Overhead Press</h3>
            <p>Build powerful shoulders, triceps, and upper chest while strengthening your core. The overhead press is crucial for complete upper body development.</p>

            <h3>7. Rows</h3>
            <p>Whether barbell, dumbbell, or cable rows, this exercise builds a thick, strong back while improving posture and shoulder health.</p>

            <h3>8. Planks</h3>
            <p>Core strength is the foundation of all movement. Planks teach full-body tension and develop the stability needed for all other exercises.</p>

            <h3>9. Bench Press</h3>
            <p>A staple for building chest, shoulder, and tricep strength. The bench press is one of the most effective exercises for upper body pushing power.</p>

            <h3>10. Romanian Deadlifts</h3>
            <p>Target your hamstrings and glutes with this hip-hinge movement. RDLs are excellent for building posterior chain strength and preventing injury.</p>

            <h3>Putting It All Together</h3>
            <p>Incorporate these exercises into your weekly routine, focusing on proper form and progressive overload. Start with 3-4 sets of 8-12 reps for most movements, adjusting based on your goals and experience level.</p>
        `
    },
    {
        title: "Nutrition 101: Fueling Your Fitness",
        category: "Nutrition",
        content: `
            <h2>Nutrition 101: Fueling Your Fitness</h2>
            
            <p>You can't out-train a bad diet. Nutrition is the foundation of any successful fitness journey, yet it's often the most misunderstood aspect. Let's break down the fundamentals of eating for performance and body composition.</p>

            <h3>Understanding Macronutrients</h3>
            <p>Your body needs three main macronutrients: protein, carbohydrates, and fats. Each plays a crucial role in your health and fitness.</p>

            <h3>Protein: The Building Block</h3>
            <p>Protein is essential for muscle repair and growth. Aim for 0.8-1g per pound of bodyweight daily. Quality sources include chicken, fish, eggs, Greek yogurt, and plant-based options like legumes and tofu.</p>

            <h3>Carbohydrates: Your Energy Source</h3>
            <p>Carbs fuel your workouts and aid recovery. Focus on complex carbohydrates like oats, rice, quinoa, and sweet potatoes. Time your carb intake around your training for optimal performance.</p>

            <h3>Fats: Essential for Health</h3>
            <p>Healthy fats support hormone production and nutrient absorption. Include sources like avocados, nuts, olive oil, and fatty fish in your diet.</p>

            <h3>Calorie Balance</h3>
            <p>To lose weight, you need a calorie deficit. To gain muscle, you need a slight surplus. Track your intake for a few weeks to understand your baseline needs.</p>

            <h3>Meal Timing</h3>
            <p>While total daily intake matters most, timing can optimize performance. Eat protein and carbs before and after training for best results.</p>

            <h3>Hydration</h3>
            <p>Don't overlook water! Aim for at least half your bodyweight in ounces daily, more if you're training hard or in hot weather.</p>

            <h3>Practical Tips</h3>
            <ul>
                <li>Meal prep on Sundays to stay consistent</li>
                <li>Don't eliminate entire food groups unless medically necessary</li>
                <li>Allow yourself 10-20% flexibility for social events and treats</li>
                <li>Focus on whole, minimally processed foods</li>
                <li>Listen to your body's hunger and fullness cues</li>
            </ul>
        `
    },
    {
        title: "The Importance of Rest & Recovery",
        category: "Wellness",
        content: `
            <h2>The Importance of Rest & Recovery</h2>
            
            <p>In our culture of "no pain, no gain," rest is often seen as weakness. But the truth is, recovery is when the magic happens. Your muscles don't grow in the gym - they grow during rest.</p>

            <h3>Why Recovery Matters</h3>
            <p>Training breaks down muscle tissue. Recovery allows your body to rebuild stronger. Without adequate rest, you risk overtraining, injury, and burnout.</p>

            <h3>Sleep: Your Secret Weapon</h3>
            <p>Aim for 7-9 hours of quality sleep nightly. Sleep is when your body releases growth hormone, repairs tissue, and consolidates neural adaptations from training.</p>

            <h3>Tips for Better Sleep</h3>
            <ul>
                <li>Keep a consistent sleep schedule, even on weekends</li>
                <li>Create a dark, cool sleeping environment</li>
                <li>Limit screen time 1-2 hours before bed</li>
                <li>Avoid caffeine after 2 PM</li>
                <li>Consider magnesium supplementation</li>
            </ul>

            <h3>Active Recovery</h3>
            <p>Rest days don't mean doing nothing. Light activity like walking, swimming, or yoga can enhance recovery by increasing blood flow without adding stress.</p>

            <h3>Nutrition for Recovery</h3>
            <p>Post-workout nutrition jumpstarts recovery. Consume protein and carbs within 2 hours of training. Stay hydrated and consider anti-inflammatory foods like berries and fatty fish.</p>

            <h3>Stress Management</h3>
            <p>Chronic stress impairs recovery. Incorporate stress-reduction practices like meditation, deep breathing, or time in nature.</p>

            <h3>Deload Weeks</h3>
            <p>Every 4-6 weeks, reduce training volume by 40-50%. This allows your body to fully recover and adapt, preventing plateaus and overtraining.</p>

            <h3>Listen to Your Body</h3>
            <p>Persistent fatigue, decreased performance, mood changes, or elevated resting heart rate signal you need more rest. Don't ignore these warnings.</p>

            <h3>Recovery Tools</h3>
            <ul>
                <li>Foam rolling and mobility work</li>
                <li>Massage or self-massage</li>
                <li>Ice baths or contrast therapy</li>
                <li>Stretching and yoga</li>
                <li>Adequate protein intake</li>
            </ul>
        `
    },
    {
        title: "Strength Training for Beginners",
        category: "Training",
        content: `
            <h2>Strength Training for Beginners</h2>
            
            <p>Starting strength training can feel overwhelming, but it doesn't have to be. This guide will give you everything you need to begin your journey confidently and safely.</p>

            <h3>Why Strength Training?</h3>
            <p>Strength training builds muscle, increases bone density, boosts metabolism, improves mental health, and enhances functional fitness for everyday life.</p>

            <h3>Getting Started: The Basics</h3>
            <p>Begin with 2-3 full-body workouts per week. Focus on compound movements that work multiple muscle groups. Allow at least one rest day between sessions.</p>

            <h3>Essential Beginner Exercises</h3>
            <ul>
                <li><strong>Bodyweight Squats:</strong> Master the movement pattern before adding weight</li>
                <li><strong>Push-Ups:</strong> Start on your knees if needed, progress to standard</li>
                <li><strong>Dumbbell Rows:</strong> Build back strength and improve posture</li>
                <li><strong>Planks:</strong> Develop core stability</li>
                <li><strong>Glute Bridges:</strong> Activate and strengthen your posterior chain</li>
            </ul>

            <h3>Progressive Overload</h3>
            <p>To get stronger, you must gradually increase the challenge. Add weight, reps, or sets over time. Small, consistent progress leads to big results.</p>

            <h3>Form is Everything</h3>
            <p>Perfect form prevents injury and maximizes results. Start light, focus on technique, and only add weight when you can perform exercises with excellent form.</p>

            <h3>Sample Beginner Workout</h3>
            <ul>
                <li>Bodyweight Squats: 3 sets x 10-12 reps</li>
                <li>Push-Ups: 3 sets x 8-10 reps</li>
                <li>Dumbbell Rows: 3 sets x 10 reps per side</li>
                <li>Planks: 3 sets x 30-45 seconds</li>
                <li>Glute Bridges: 3 sets x 12-15 reps</li>
            </ul>

            <h3>Common Mistakes to Avoid</h3>
            <ul>
                <li>Doing too much too soon - start conservative</li>
                <li>Skipping warm-ups - always prepare your body</li>
                <li>Neglecting rest days - recovery is crucial</li>
                <li>Poor form for heavier weights - technique first</li>
                <li>Not tracking progress - write down your workouts</li>
            </ul>

            <h3>When to Progress</h3>
            <p>After 4-6 weeks of consistent training, you're ready to add complexity. Introduce barbell exercises, increase weight, or try more advanced variations.</p>

            <h3>Stay Consistent</h3>
            <p>Results take time. Commit to showing up 2-3 times per week for at least 12 weeks. Trust the process and celebrate small victories along the way.</p>
        `
    }
];

let currentTransformation = 0;
let sliderPosition = 50;

document.addEventListener('DOMContentLoaded', function() {
    lucide.createIcons();
    initMobileMenu();
    initTransformationSlider();
    initBlogModals();
    initScrollAnimations();
});

function initMobileMenu() {
    const menuToggle = document.getElementById('menuToggle');
    const mobileSheet = document.getElementById('mobileSheet');
    const sheetClose = document.getElementById('sheetClose');
    const sheetBackdrop = document.getElementById('sheetBackdrop');
    const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

    menuToggle.addEventListener('click', () => {
        mobileSheet.classList.add('active');
    });

    sheetClose.addEventListener('click', () => {
        mobileSheet.classList.remove('active');
    });

    sheetBackdrop.addEventListener('click', () => {
        mobileSheet.classList.remove('active');
    });

    mobileNavLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileSheet.classList.remove('active');
        });
    });
}

function initTransformationSlider() {
    const prevButton = document.getElementById('prevSlide');
    const nextButton = document.getElementById('nextSlide');
    const dots = document.querySelectorAll('.dot');
    const sliderDivider = document.getElementById('sliderDivider');
    const afterImage = document.querySelector('.after-image');

    prevButton.addEventListener('click', () => {
        currentTransformation = (currentTransformation - 1 + transformations.length) % transformations.length;
        updateTransformation();
    });

    nextButton.addEventListener('click', () => {
        currentTransformation = (currentTransformation + 1) % transformations.length;
        updateTransformation();
    });

    dots.forEach(dot => {
        dot.addEventListener('click', (e) => {
            currentTransformation = parseInt(e.target.dataset.index);
            updateTransformation();
        });
    });

    let isDragging = false;

    sliderDivider.addEventListener('mousedown', startDragging);
    sliderDivider.addEventListener('touchstart', startDragging);

    function startDragging(e) {
        isDragging = true;
        e.preventDefault();
    }

    document.addEventListener('mousemove', drag);
    document.addEventListener('touchmove', drag);

    document.addEventListener('mouseup', stopDragging);
    document.addEventListener('touchend', stopDragging);

    function drag(e) {
        if (!isDragging) return;

        const container = document.querySelector('.before-after-container');
        const rect = container.getBoundingClientRect();
        const x = (e.type.includes('touch') ? e.touches[0].clientX : e.clientX) - rect.left;
        const percentage = (x / rect.width) * 100;

        sliderPosition = Math.max(0, Math.min(100, percentage));
        updateSliderPosition();
    }

    function stopDragging() {
        isDragging = false;
    }

    function updateSliderPosition() {
        const sliderDivider = document.getElementById('sliderDivider');
        const sliderContainer = document.querySelector('.before-after-slider');

        sliderDivider.style.left = `${sliderPosition}%`;
        sliderContainer.style.setProperty('--slider-position', `${sliderPosition}%`);
    }

    updateTransformation();
}

function updateTransformation() {
    const transformation = transformations[currentTransformation];
    
    document.getElementById('beforeImage').src = transformation.beforeImage;
    document.getElementById('afterImage').src = transformation.afterImage;
    document.getElementById('clientName').textContent = transformation.name;
    document.getElementById('clientResult').textContent = transformation.result;
    document.getElementById('clientTestimonial').textContent = transformation.testimonial;

    document.querySelectorAll('.dot').forEach((dot, index) => {
        dot.classList.toggle('active', index === currentTransformation);
    });

    lucide.createIcons();
}

function initBlogModals() {
    const blogCards = document.querySelectorAll('.blog-card');
    const modal = document.getElementById('blogModal');
    const modalBody = document.getElementById('modalBody');
    const modalClose = document.getElementById('modalClose');
    const modalBackdrop = document.getElementById('modalBackdrop');

    blogCards.forEach(card => {
        card.addEventListener('click', () => {
            const articleIndex = parseInt(card.dataset.article);
            const article = blogArticles[articleIndex];
            
            modalBody.innerHTML = article.content;
            modal.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    });

    modalClose.addEventListener('click', closeModal);
    modalBackdrop.addEventListener('click', closeModal);

    function closeModal() {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeModal();
        }
    });
}

function initScrollAnimations() {
    const sections = document.querySelectorAll('.fade-in-section');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, {
        threshold: 0.1
    });

    sections.forEach(section => {
        observer.observe(section);
    });
}
